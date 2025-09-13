/**
 * Composable for form validation
 * Provides utilities for validating form fields and managing form state
 */

export const useFormValidation = () => {
  /**
   * Validation rules
   */
  const rules = {
    required: (value) => {
      if (typeof value === 'string') {
        return value.trim().length > 0 ? true : 'This field is required'
      }
      return value ? true : 'This field is required'
    },
    
    email: (value) => {
      if (!value) return true // Allow empty if not required
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(value) ? true : 'Please enter a valid email address'
    },
    
    phone: (value) => {
      if (!value) return true
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
      return phoneRegex.test(value.replace(/\s/g, '')) ? true : 'Please enter a valid phone number'
    },
    
    minLength: (min) => (value) => {
      if (!value) return true
      return value.length >= min ? true : `Must be at least ${min} characters`
    },
    
    maxLength: (max) => (value) => {
      if (!value) return true
      return value.length <= max ? true : `Must be no more than ${max} characters`
    },
    
    numeric: (value) => {
      if (!value) return true
      return !isNaN(value) && !isNaN(parseFloat(value)) ? true : 'Must be a valid number'
    },
    
    positive: (value) => {
      if (!value) return true
      const num = parseFloat(value)
      return num > 0 ? true : 'Must be a positive number'
    },
    
    kishCard: (value) => {
      if (!value) return true
      const kishCardRegex = /^[0-9]{10,16}$/
      return kishCardRegex.test(value) ? true : 'Please enter a valid Kish card number'
    },
    
    nationalId: (value) => {
      if (!value) return true
      const nationalIdRegex = /^[0-9]{10}$/
      return nationalIdRegex.test(value) ? true : 'Please enter a valid 10-digit national ID'
    },
    
    password: (value) => {
      if (!value) return true
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
      return passwordRegex.test(value) ? true : 'Password must be at least 8 characters with uppercase, lowercase, and number'
    },
    
    confirmPassword: (password) => (value) => {
      if (!value) return true
      return value === password ? true : 'Passwords do not match'
    }
  }

  /**
   * Validate a single field
   * @param {any} value - The value to validate
   * @param {Array|Function} validationRules - Array of validation rules or single rule
   * @returns {string|true} - Error message or true if valid
   */
  const validateField = (value, validationRules) => {
    if (!validationRules) return true
    
    const rulesArray = Array.isArray(validationRules) ? validationRules : [validationRules]
    
    for (const rule of rulesArray) {
      let result
      if (typeof rule === 'function') {
        result = rule(value)
      } else if (typeof rule === 'string' && rules[rule]) {
        result = rules[rule](value)
      } else if (typeof rule === 'object' && rule.rule) {
        const ruleFunction = rules[rule.rule]
        if (ruleFunction) {
          result = ruleFunction(rule.param)(value)
        }
      }
      
      if (result !== true) {
        return result
      }
    }
    
    return true
  }

  /**
   * Validate entire form
   * @param {Object} formData - Form data object
   * @param {Object} validationSchema - Validation schema object
   * @returns {Object} - Object with errors and isValid flag
   */
  const validateForm = (formData, validationSchema) => {
    const errors = {}
    let isValid = true
    
    for (const [fieldName, rules] of Object.entries(validationSchema)) {
      const fieldValue = formData[fieldName]
      const error = validateField(fieldValue, rules)
      
      if (error !== true) {
        errors[fieldName] = error
        isValid = false
      }
    }
    
    return { errors, isValid }
  }

  /**
   * Create reactive form state
   * @param {Object} initialData - Initial form data
   * @param {Object} validationSchema - Validation schema
   * @returns {Object} - Reactive form state
   */
  const createFormState = (initialData = {}, validationSchema = {}) => {
    const formData = reactive({ ...initialData })
    const errors = reactive({})
    const touched = reactive({})
    const isSubmitting = ref(false)
    
    /**
     * Validate single field and update errors
     * @param {string} fieldName - Field name to validate
     */
    const validateFieldAndUpdate = (fieldName) => {
      if (validationSchema[fieldName]) {
        const error = validateField(formData[fieldName], validationSchema[fieldName])
        if (error !== true) {
          errors[fieldName] = error
        } else {
          delete errors[fieldName]
        }
      }
    }
    
    /**
     * Mark field as touched
     * @param {string} fieldName - Field name
     */
    const touchField = (fieldName) => {
      touched[fieldName] = true
      validateFieldAndUpdate(fieldName)
    }
    
    /**
     * Validate entire form
     * @returns {boolean} - Whether form is valid
     */
    const validate = () => {
      const result = validateForm(formData, validationSchema)
      Object.assign(errors, result.errors)
      return result.isValid
    }
    
    /**
     * Reset form to initial state
     */
    const reset = () => {
      Object.assign(formData, initialData)
      Object.keys(errors).forEach(key => delete errors[key])
      Object.keys(touched).forEach(key => delete touched[key])
      isSubmitting.value = false
    }
    
    /**
     * Submit form with validation
     * @param {Function} submitFunction - Function to call on submit
     * @returns {Promise} - Promise that resolves when submit is complete
     */
    const submit = async (submitFunction) => {
      if (!validate()) {
        return false
      }
      
      isSubmitting.value = true
      try {
        await submitFunction(formData)
        return true
      } catch (error) {
        console.error('Form submission error:', error)
        return false
      } finally {
        isSubmitting.value = false
      }
    }
    
    return {
      formData,
      errors,
      touched,
      isSubmitting,
      validateFieldAndUpdate,
      touchField,
      validate,
      reset,
      submit
    }
  }

  /**
   * Create validation schema for common forms
   */
  const createValidationSchema = {
    login: {
      kishCard: [rules.required, rules.kishCard],
      password: [rules.required, rules.minLength(6)]
    },
    
    register: {
      firstName: [rules.required, rules.minLength(2)],
      lastName: [rules.required, rules.minLength(2)],
      email: [rules.required, rules.email],
      phone: [rules.required, rules.phone],
      nationalId: [rules.required, rules.nationalId],
      password: [rules.required, rules.password],
      confirmPassword: [rules.required, rules.confirmPassword]
    },
    
    profile: {
      firstName: [rules.required, rules.minLength(2)],
      lastName: [rules.required, rules.minLength(2)],
      email: [rules.required, rules.email],
      phone: [rules.phone]
    },
    
    investment: {
      amount: [rules.required, rules.numeric, rules.positive],
      projectId: [rules.required]
    },
    
    payment: {
      amount: [rules.required, rules.numeric, rules.positive],
      description: [rules.maxLength(200)]
    }
  }

  return {
    rules,
    validateField,
    validateForm,
    createFormState,
    createValidationSchema
  }
}
