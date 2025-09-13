import { defineStore } from 'pinia'
import { reservationsApi, operationsApi } from '~/utils/api'

export interface Reservation {
  id: string
  userId: string
  name: string
  category: string
  bookingId: string
  date: string
  duration: number
  price: number
  status: 'confirmed' | 'pending' | 'cancelled'
  qrCode: string
  createdAt: string
}

export interface ReservationsState {
  reservations: Reservation[]
  isLoading: boolean
  error: string | null
}

export const useReservationsStore = defineStore('reservations', {
  state: (): ReservationsState => ({
    reservations: [],
    isLoading: false,
    error: null
  }),

  getters: {
    userReservations: (state) => (userId: string) => 
      state.reservations.filter(r => r.userId === userId),
    reservationsByCategory: (state) => (category: string) => 
      state.reservations.filter(r => r.category === category),
    reservationById: (state) => (id: string) => 
      state.reservations.find(r => r.id === id)
  },

  actions: {
    async fetchReservations(userId?: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = userId 
          ? await reservationsApi.getByUserId(userId)
          : await reservationsApi.getAll()
        
        if (response.success) {
          this.reservations = response.data
        } else {
          this.error = response.error || 'Failed to fetch reservations'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch reservations'
      } finally {
        this.isLoading = false
      }
    },

    async createReservation(reservationData: Omit<Reservation, 'id' | 'bookingId' | 'qrCode' | 'createdAt'>) {
      this.isLoading = true
      this.error = null

      try {
        const response = await operationsApi.createReservation(reservationData)
        
        if (response.success) {
          this.reservations.unshift(response.data)
          return { success: true, reservation: response.data }
        } else {
          this.error = response.error || 'Failed to create reservation'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to create reservation'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    }
  }
})
