<template>
  <div>
    <!-- Role Selection -->
    <div v-if="!selectedRole" class="space-y-6">
      <div class="text-center mb-8">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {{ $t('auth.register') }}
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          نقش خود را برای شروع انتخاب کنید
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4">
        <!-- Kish Resident -->
        <UCard 
          class="glass-card-ios cursor-pointer hover:shadow-lg transition-shadow"
          :class="{ 'ring-2 ring-blue-500': selectedRole === 'resident' }"
          @click="selectRole('resident')"
        >
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="home" :size="24" class="text-blue-600 dark:text-blue-400" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('auth.resident') }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                به عنوان ساکن کیش عضو شوید تا به فرصت‌های سرمایه‌گذاری و خدمات محلی دسترسی داشته باشید
              </p>
            </div>
            <SvgIcon name="chevron-right" :size="20" class="text-gray-400" />
          </div>
        </UCard>

        <!-- Tourist -->
        <UCard 
          class="glass-card-ios cursor-pointer hover:shadow-lg transition-shadow"
          :class="{ 'ring-2 ring-green-500': selectedRole === 'tourist' }"
          @click="selectRole('tourist')"
        >
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="camera" :size="24" class="text-green-600 dark:text-green-400" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('auth.tourist') }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                به عنوان بازدیدکننده ثبت‌نام کنید تا جاذبه‌ها را رزرو کنید و به خدمات گردشگری دسترسی داشته باشید
              </p>
            </div>
            <SvgIcon name="chevron-right" :size="20" class="text-gray-400" />
          </div>
        </UCard>
      </div>
    </div>

    <!-- Registration Form -->
    <div v-else class="space-y-6">
      <!-- Back Button -->
      <UButton
        icon="arrow-left"
        variant="ghost"
        size="sm"
        @click="selectedRole = null"
        class="mb-4 min-h-[44px]"
      >
        {{ $t('common.back') }}
      </UButton>

      <!-- Role Badge -->
      <div class="flex items-center justify-center mb-6">
        <UBadge 
          :color="getRoleColor(selectedRole)"
          size="lg"
          variant="soft"
        >
          <SvgIcon :name="getRoleIcon(selectedRole)" :size="16" class="mr-2" />
          {{ $t(`auth.${selectedRole}`) }}
        </UBadge>
      </div>

      <!-- Registration Form -->
      <UForm
        :state="form"
        :schema="schema"
        @submit="handleRegister"
        class="space-y-6"
      >
        <!-- Personal Information -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormGroup
            :label="$t('profile.firstName')"
            name="firstName"
            required
          >
            <UInput
              v-model="form.firstName"
              :placeholder="$t('profile.firstName')"
              icon="user"
              :error="touched.firstName && errors.firstName"
              @blur="touchField('firstName')"
            />
          </UFormGroup>

          <UFormGroup
            :label="$t('profile.lastName')"
            name="lastName"
            required
          >
            <UInput
              v-model="form.lastName"
              :placeholder="$t('profile.lastName')"
              icon="user"
              :error="touched.lastName && errors.lastName"
              @blur="touchField('lastName')"
            />
          </UFormGroup>
        </div>

        <!-- Contact Information -->
        <UFormGroup
          :label="$t('auth.email')"
          name="email"
          required
        >
          <UInput
            v-model="form.email"
            type="email"
            placeholder="john@example.com"
            icon="envelope"
            :error="touched.email && errors.email"
            @blur="touchField('email')"
          />
        </UFormGroup>

        <UFormGroup
          :label="$t('auth.phone')"
          name="phone"
          :required="selectedRole === 'resident'"
        >
          <UInput
            v-model="form.phone"
            type="tel"
            placeholder="+98-912-345-6789"
            icon="phone"
          />
        </UFormGroup>

        <!-- Kish Resident Specific Fields -->
        <template v-if="selectedRole === 'resident'">
          <UFormGroup
            :label="$t('auth.kishCard')"
            name="kishCardId"
            required
          >
            <UInput
              v-model="form.kishCardId"
              placeholder="KISH-123456"
              icon="identification"
            />
          </UFormGroup>

          <UFormGroup
            :label="$t('auth.nationalId')"
            name="nationalId"
            required
          >
            <UInput
              v-model="form.nationalId"
              placeholder="1234567890"
              icon="identification"
            />
          </UFormGroup>
        </template>

        <!-- Password -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormGroup
            :label="$t('auth.password')"
            name="password"
            required
          >
            <UInput
              v-model="form.password"
              type="password"
              :placeholder="$t('auth.password')"
              icon="lock-closed"
            />
          </UFormGroup>

          <UFormGroup
            :label="$t('auth.confirmPassword')"
            name="confirmPassword"
            required
          >
            <UInput
              v-model="form.confirmPassword"
              type="password"
              :placeholder="$t('auth.confirmPassword')"
              icon="lock-closed"
            />
          </UFormGroup>
        </div>

        <!-- Terms and Conditions -->
        <UFormGroup name="acceptTerms" required>
          <UCheckbox
            v-model="form.acceptTerms"
            :label="$t('auth.acceptTerms')"
          />
        </UFormGroup>

        <!-- Submit Button -->
        <UButton
          type="submit"
          color="blue"
          size="lg"
          :loading="isSubmitting"
          :disabled="isSubmitting"
          class="w-full touch-target"
        >
          {{ $t('auth.register') }}
        </UButton>
      </UForm>

      <!-- Login Link -->
      <div class="text-center">
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Already have an account?
          <UButton
            variant="link"
            size="sm"
            @click="navigateTo('/auth/login')"
          >
            {{ $t('auth.login') }}
          </UButton>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod'

// Set layout
definePageMeta({
  layout: 'auth'
})

const { t } = useI18n()
const { createFormState, createValidationSchema } = useFormValidation()

// Reactive state
const selectedRole = ref<'resident' | 'tourist' | null>(null)

// Form state with validation
const {
  formData: form,
  errors,
  touched,
  isSubmitting,
  touchField,
  validate,
  submit
} = createFormState({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  kishCardId: '',
  nationalId: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
}, createValidationSchema.register)

// Update validation schema to include Kish card validation
const validationSchema = {
  ...createValidationSchema.register,
  kishCardId: [rules.required, rules.kishCard],
  acceptTerms: [rules.required]
}

// Store
const { register, isLoading } = useAuthStore()

// Methods
const selectRole = (role: 'resident' | 'tourist') => {
  selectedRole.value = role
  // Reset form
  Object.keys(form).forEach(key => {
    form[key] = key === 'acceptTerms' ? false : ''
  })
}

const getRoleColor = (role: string) => {
  const colors = {
    resident: 'blue',
    tourist: 'green'
  }
  return colors[role] || 'gray'
}

const getRoleIcon = (role: string) => {
  const icons = {
    resident: 'home',
    tourist: 'camera'
  }
  return icons[role] || 'user'
}

const handleRegister = async () => {
  if (!selectedRole.value) return

  const result = await register({
    role: selectedRole.value,
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    phone: form.phone,
    kishCardId: form.kishCardId,
    nationalId: form.nationalId,
    password: form.password
  })

  if (result.success) {
    // Redirect to dashboard
    await navigateTo('/dashboard')
  } else {
    // Show error toast
    const toast = useToast()
    toast.add({
      title: $t('auth.registrationFailed'),
      description: result.error || $t('auth.registrationFailed'),
      color: 'red'
    })
  }
}

// Check if user is already authenticated
const { isAuthenticated } = useAuthStore()
watchEffect(() => {
  if (isAuthenticated) {
    navigateTo('/dashboard')
  }
})
</script>
