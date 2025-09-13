import { defineStore } from 'pinia'
import { couponsApi } from '~/utils/api'

export interface Coupon {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  discount: number
  discountType: 'percentage' | 'fixed'
  maxAmount: number
  validUntil: string
  category: string
  provider: string
  providerEn: string
  terms: string
  termsEn: string
  isActive: boolean
  createdAt: string
}

export interface CouponsState {
  coupons: Coupon[]
  isLoading: boolean
  error: string | null
}

export const useCouponsStore = defineStore('coupons', {
  state: (): CouponsState => ({
    coupons: [],
    isLoading: false,
    error: null
  }),

  getters: {
    activeCoupons: (state) => state.coupons.filter(c => c.isActive),
    couponsByCategory: (state) => (category: string) => 
      state.coupons.filter(c => c.category === category),
    couponById: (state) => (id: string) => 
      state.coupons.find(c => c.id === id)
  },

  actions: {
    async fetchCoupons() {
      this.isLoading = true
      this.error = null

      try {
        const response = await couponsApi.getAll()
        if (response.success) {
          this.coupons = response.data
        } else {
          this.error = response.error || 'Failed to fetch coupons'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch coupons'
      } finally {
        this.isLoading = false
      }
    },

    async getCoupon(id: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = await couponsApi.getById(id)
        if (response.success) {
          return { success: true, coupon: response.data }
        } else {
          this.error = response.error || 'Coupon not found'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch coupon'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    }
  }
})
