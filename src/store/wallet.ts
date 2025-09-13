import { defineStore } from 'pinia'
import { transactionsApi, operationsApi } from '~/utils/api'

export interface Transaction {
  id: string
  type: 'credit' | 'debit' | 'investment' | 'return' | 'commission' | 'refund'
  amount: number
  description: string
  date: string
  status: 'completed' | 'pending' | 'failed'
  reference?: string
  projectId?: string
}

export interface WalletState {
  balance: number
  transactions: Transaction[]
  isLoading: boolean
  error: string | null
}

export const useWalletStore = defineStore('wallet', {
  state: (): WalletState => ({
    balance: 0,
    transactions: [],
    isLoading: false,
    error: null
  }),

  getters: {
    totalInvested: (state) => {
      return state.transactions
        .filter(t => t.type === 'investment' && t.status === 'completed')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    },
    totalReturns: (state) => {
      return state.transactions
        .filter(t => t.type === 'return' && t.status === 'completed')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    totalCommissions: (state) => {
      return state.transactions
        .filter(t => t.type === 'commission' && t.status === 'completed')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    recentTransactions: (state) => {
      return state.transactions
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 10)
    },
    transactionsByType: (state) => (type: string) => {
      return state.transactions.filter(t => t.type === type)
    }
  },

  actions: {
    async fetchTransactions(userId: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = await transactionsApi.getByUserId(userId)
        if (response.success) {
          this.transactions = response.data
          // Calculate balance from transactions
          this.balance = response.data.reduce((sum, t) => {
            if (t.type === 'credit' || t.type === 'return' || t.type === 'commission') {
              return sum + t.amount
            } else if (t.type === 'debit' || t.type === 'investment') {
              return sum - Math.abs(t.amount)
            }
            return sum
          }, 0)
        } else {
          this.error = response.error || 'Failed to fetch transactions'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch transactions'
      } finally {
        this.isLoading = false
      }
    },

    async addFunds(amount: number, method: string = 'bank_transfer', userId: string = 'user-1') {
      this.isLoading = true
      this.error = null

      try {
        const response = await operationsApi.addFunds(amount, method, userId)
        
        if (response.success) {
          const transaction = response.data
          this.balance += amount
          this.transactions.unshift(transaction)
          return { success: true }
        } else {
          this.error = response.error || 'Failed to add funds'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add funds'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async withdraw(amount: number, method: string = 'bank_transfer') {
      this.isLoading = true
      this.error = null

      try {
        if (amount > this.balance) {
          throw new Error('Insufficient balance')
        }

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        const transaction: Transaction = {
          id: Date.now().toString(),
          type: 'debit',
          amount: -amount,
          description: `Withdrawal via ${method}`,
          date: new Date().toISOString(),
          status: 'completed'
        }

        this.balance -= amount
        this.transactions.unshift(transaction)

        return { success: true }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Withdrawal failed'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async makeInvestment(amount: number, projectId: string, projectName: string) {
      this.isLoading = true
      this.error = null

      try {
        if (amount > this.balance) {
          throw new Error('Insufficient balance')
        }

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        const transaction: Transaction = {
          id: Date.now().toString(),
          type: 'investment',
          amount: -amount,
          description: `Investment in ${projectName}`,
          date: new Date().toISOString(),
          status: 'completed',
          projectId
        }

        this.balance -= amount
        this.transactions.unshift(transaction)

        return { success: true }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Investment failed'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async addReturn(amount: number, projectId: string, projectName: string) {
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'return',
        amount,
        description: `Return from ${projectName}`,
        date: new Date().toISOString(),
        status: 'completed',
        projectId
      }

      this.balance += amount
      this.transactions.unshift(transaction)
    },

    async addCommission(amount: number, description: string) {
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'commission',
        amount,
        description,
        date: new Date().toISOString(),
        status: 'completed'
      }

      this.balance += amount
      this.transactions.unshift(transaction)
    },

  }
})
