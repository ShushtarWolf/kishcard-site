import { defineStore } from 'pinia'
import { installmentsApi, operationsApi } from '~/utils/api'

export interface Installment {
  id: string
  userId: string
  projectId: string
  amount: number
  dueDate: string
  status: 'upcoming' | 'paid' | 'overdue'
  type: string
  description: string
  paidDate?: string
  createdAt: string
}

export interface InstallmentsState {
  installments: Installment[]
  isLoading: boolean
  error: string | null
}

export const useInstallmentsStore = defineStore('installments', {
  state: (): InstallmentsState => ({
    installments: [],
    isLoading: false,
    error: null
  }),

  getters: {
    userInstallments: (state) => (userId: string) => 
      state.installments.filter(i => i.userId === userId),
    upcomingInstallments: (state) => (userId: string) => 
      state.installments.filter(i => i.userId === userId && i.status === 'upcoming'),
    overdueInstallments: (state) => (userId: string) => 
      state.installments.filter(i => i.userId === userId && i.status === 'overdue'),
    paidInstallments: (state) => (userId: string) => 
      state.installments.filter(i => i.userId === userId && i.status === 'paid'),
    installmentById: (state) => (id: string) => 
      state.installments.find(i => i.id === id)
  },

  actions: {
    async fetchInstallments(userId?: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = userId 
          ? await installmentsApi.getByUserId(userId)
          : await installmentsApi.getAll()
        
        if (response.success) {
          this.installments = response.data
        } else {
          this.error = response.error || 'Failed to fetch installments'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch installments'
      } finally {
        this.isLoading = false
      }
    },

    async payInstallment(installmentId: string, userId: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = await operationsApi.payInstallment(installmentId, userId)
        
        if (response.success) {
          const installment = this.installments.find(i => i.id === installmentId)
          if (installment) {
            installment.status = 'paid'
            installment.paidDate = new Date().toISOString()
          }
          return { success: true, payment: response.data }
        } else {
          this.error = response.error || 'Failed to pay installment'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to pay installment'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    }
  }
})
