import { defineStore } from 'pinia'

export interface User {
  id: string
  role: 'resident' | 'tourist' | 'admin'
  firstName: string
  lastName: string
  email: string
  phone?: string
  kishCardId?: string
  nationalId?: string
  avatar?: string
  isVerified: boolean
  createdAt: string
  lastLogin: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  selectedRole: 'resident' | 'tourist' | 'admin' | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    selectedRole: null
  }),
  

  getters: {
    isResident: (state) => state.user?.role === 'resident',
    isTourist: (state) => state.user?.role === 'tourist',
    isAdmin: (state) => state.user?.role === 'admin',
    fullName: (state) => state.user ? `${state.user.firstName} ${state.user.lastName}` : '',
    userInitials: (state) => {
      if (!state.user) return ''
      return `${state.user.firstName[0]}${state.user.lastName[0]}`.toUpperCase()
    }
  },

  actions: {
    async login(credentials: { 
      identifier: string
      role: 'resident' | 'tourist' | 'admin'
    }) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Mock user data based on role
        const mockUsers: Record<string, User> = {
          resident: {
            id: '1',
            role: 'resident',
            firstName: 'احمد',
            lastName: 'احمدی',
            email: 'ahmad@example.com',
            phone: '+98-912-345-6789',
            kishCardId: 'KISH-123456',
            nationalId: '1234567890',
            isVerified: true,
            createdAt: '2024-01-01',
            lastLogin: new Date().toISOString()
          },
          tourist: {
            id: '2',
            role: 'tourist',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1-555-123-4567',
            isVerified: true,
            createdAt: '2024-01-01',
            lastLogin: new Date().toISOString()
          },
          admin: {
            id: '3',
            role: 'admin',
            firstName: 'مدیر',
            lastName: 'سیستم',
            email: 'admin@neomaskan.com',
            phone: '+98-912-000-0000',
            kishCardId: 'ADMIN-001',
            isVerified: true,
            createdAt: '2024-01-01',
            lastLogin: new Date().toISOString()
          }
        }

        // Simple validation - no password required
        if (credentials.identifier === 'demo') {
          this.user = mockUsers[credentials.role]
          this.isAuthenticated = true
          this.selectedRole = credentials.role
          
          // Store in localStorage for persistence
          if (process.client) {
            localStorage.setItem('neomaskan_user', JSON.stringify(this.user))
            localStorage.setItem('neomaskan_auth', 'true')
            localStorage.setItem('neomaskan_selected_role', credentials.role)
          }
          
          return { success: true }
        } else {
          throw new Error('Invalid identifier')
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'ورود ناموفق'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async register(userData: {
      role: 'resident' | 'tourist'
      firstName: string
      lastName: string
      email: string
      phone?: string
      kishCardId?: string
      nationalId?: string
      password: string
    }) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        const newUser: User = {
          id: Date.now().toString(),
          role: userData.role,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          kishCardId: userData.kishCardId,
          nationalId: userData.nationalId,
          isVerified: false,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        }

        this.user = newUser
        this.isAuthenticated = true
        this.selectedRole = userData.role

        // Store in localStorage
        if (process.client) {
          localStorage.setItem('neomaskan_user', JSON.stringify(this.user))
          localStorage.setItem('neomaskan_auth', 'true')
          localStorage.setItem('neomaskan_selected_role', userData.role)
        }

        return { success: true }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Registration failed'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async logout() {
      this.user = null
      this.isAuthenticated = false
      this.error = null
      this.selectedRole = null

      // Clear localStorage
      if (process.client) {
        localStorage.removeItem('neomaskan_user')
        localStorage.removeItem('neomaskan_auth')
        localStorage.removeItem('neomaskan_selected_role')
      }

      // Navigate to login page
      await navigateTo('/auth/login')
    },

    async checkAuth() {
      if (process.client) {
        const storedUser = localStorage.getItem('neomaskan_user')
        const storedAuth = localStorage.getItem('neomaskan_auth')
        const storedRole = localStorage.getItem('neomaskan_selected_role')

        if (storedUser && storedAuth === 'true') {
          try {
            this.user = JSON.parse(storedUser)
            this.isAuthenticated = true
            this.selectedRole = storedRole as 'resident' | 'tourist' | 'admin' | null
          } catch (error) {
            // Centralized error handling (removed console.error)
            this.clearAuth()
          }
        }
      }
    },

    clearAuth() {
      this.user = null
      this.isAuthenticated = false
      this.error = null
      this.selectedRole = null

      if (process.client) {
        localStorage.removeItem('neomaskan_user')
        localStorage.removeItem('neomaskan_auth')
        localStorage.removeItem('neomaskan_selected_role')
      }
    },

    updateProfile(updates: Partial<User>) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
        
        if (process.client) {
          localStorage.setItem('neomaskan_user', JSON.stringify(this.user))
        }
      }
    },

    // Role management methods
    setSelectedRole(role: 'resident' | 'tourist' | 'admin') {
      this.selectedRole = role
      
      if (process.client) {
        localStorage.setItem('neomaskan_selected_role', role)
      }
    },

    getStoredRole(): 'resident' | 'tourist' | 'admin' | null {
      if (process.client) {
        const storedRole = localStorage.getItem('neomaskan_selected_role')
        return storedRole as 'resident' | 'tourist' | 'admin' | null
      }
      return null
    },

    clearStoredRole() {
      if (process.client) {
        localStorage.removeItem('neomaskan_selected_role')
      }
      this.selectedRole = null
    },

    hasStoredRole(): boolean {
      return this.getStoredRole() !== null
    },

    // Auto-login with stored role
    async autoLoginWithStoredRole() {
      const storedRole = this.getStoredRole()
      if (storedRole && !this.isAuthenticated) {
        this.selectedRole = storedRole
        const result = await this.login({
          identifier: 'demo',
          role: storedRole
        })
        return result.success
      }
      return false
    }
  }
})
