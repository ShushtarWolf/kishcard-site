import { defineStore } from 'pinia'
import { jobsApi } from '~/utils/api'

export interface Job {
  id: string
  title: string
  titleEn: string
  company: string
  companyEn: string
  location: string
  locationEn: string
  category: string
  employmentType: 'fullTime' | 'partTime' | 'contract' | 'internship'
  salary: string
  description: string
  descriptionEn: string
  requirements: string[]
  requirementsEn: string[]
  benefits: string[]
  benefitsEn: string[]
  isActive: boolean
  postedAt: string
  expiresAt: string
}

export interface JobsState {
  jobs: Job[]
  isLoading: boolean
  error: string | null
}

export const useJobsStore = defineStore('jobs', {
  state: (): JobsState => ({
    jobs: [],
    isLoading: false,
    error: null
  }),

  getters: {
    activeJobs: (state) => state.jobs.filter(j => j.isActive),
    jobsByCategory: (state) => (category: string) => 
      state.jobs.filter(j => j.category === category),
    jobById: (state) => (id: string) => 
      state.jobs.find(j => j.id === id)
  },

  actions: {
    async fetchJobs() {
      this.isLoading = true
      this.error = null

      try {
        const response = await jobsApi.getAll()
        if (response.success) {
          this.jobs = response.data
        } else {
          this.error = response.error || 'Failed to fetch jobs'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch jobs'
      } finally {
        this.isLoading = false
      }
    },

    async getJob(id: string) {
      this.isLoading = true
      this.error = null

      try {
        const response = await jobsApi.getById(id)
        if (response.success) {
          return { success: true, job: response.data }
        } else {
          this.error = response.error || 'Job not found'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch job'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    }
  }
})
