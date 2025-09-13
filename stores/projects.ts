import { defineStore } from 'pinia'
import { projectsApi, operationsApi } from '~/utils/api'

export interface Project {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  category: 'residential' | 'commercial' | 'infrastructure' | 'tourism'
  status: 'draft' | 'pending' | 'approved' | 'funding' | 'completed' | 'rejected'
  fundingTarget: number
  fundingRaised: number
  expectedROI: number
  duration: number // in months
  startDate: string
  endDate: string
  location: string
  locationEn: string
  developer: string
  developerEn: string
  images: string[]
  documents: string[]
  neosanjScore?: number
  expertEvaluations: ExpertEvaluation[]
  sukukPrice: number
  totalUnits: number
  availableUnits: number
  contractType: 'murabaha' | 'ijara' | 'istisna' | 'musharaka'
  riskLevel: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
}

export interface ExpertEvaluation {
  id: string
  expertId: string
  expertName: string
  projectId: string
  technicalScore: number
  financialScore: number
  legalScore: number
  overallScore: number
  comments: string
  recommendations: string
  date: string
}

export interface Investment {
  id: string
  userId: string
  projectId: string
  units: number
  amount: number
  date: string
  status: 'active' | 'completed' | 'cancelled'
  expectedReturn: number
  actualReturn?: number
}

export interface ProjectsState {
  projects: Project[]
  investments: Investment[]
  isLoading: boolean
  error: string | null
}

export const useProjectsStore = defineStore('projects', {
  state: (): ProjectsState => ({
    projects: [],
    investments: [],
    isLoading: false,
    error: null
  }),

  getters: {
    activeProjects: (state) => state.projects.filter(p => p.status === 'funding'),
    completedProjects: (state) => state.projects.filter(p => p.status === 'completed'),
    pendingProjects: (state) => state.projects.filter(p => p.status === 'pending'),
    approvedProjects: (state) => state.projects.filter(p => p.status === 'approved'),
    projectsByCategory: (state) => (category: string) => 
      state.projects.filter(p => p.category === category),
    projectById: (state) => (id: string) => 
      state.projects.find(p => p.id === id),
    userInvestments: (state) => (userId: string) => 
      state.investments.filter(i => i.userId === userId),
    totalInvested: (state) => 
      state.investments.reduce((sum, inv) => sum + inv.amount, 0),
    fundingProgress: (state) => (projectId: string) => {
      const project = state.projects.find(p => p.id === projectId)
      if (!project) return 0
      return (project.fundingRaised / project.fundingTarget) * 100
    }
  },

  actions: {
    async fetchProjects() {
      this.isLoading = true
      this.error = null

      try {
        const response = await projectsApi.getAll()
        if (response.success) {
          this.projects = response.data
        } else {
          this.error = response.error || 'Failed to fetch projects'
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch projects'
      } finally {
        this.isLoading = false
      }
    },

    async investInProject(projectId: string, units: number, userId: string) {
      this.isLoading = true
      this.error = null

      try {
        const project = this.projects.find(p => p.id === projectId)
        if (!project) {
          throw new Error('Project not found')
        }

        if (units > project.availableUnits) {
          throw new Error('Insufficient units available')
        }

        const response = await operationsApi.investInProject(projectId, units, userId)
        
        if (response.success) {
          const investment = response.data
          this.investments.push(investment)
          
          // Update project funding
          project.fundingRaised += investment.amount
          project.availableUnits -= units
          
          return { success: true, investment }
        } else {
          this.error = response.error || 'Investment failed'
          return { success: false, error: this.error }
        }
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Investment failed'
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    async addExpertEvaluation(evaluation: Omit<ExpertEvaluation, 'id' | 'date'>) {
      const newEvaluation: ExpertEvaluation = {
        ...evaluation,
        id: Date.now().toString(),
        date: new Date().toISOString()
      }

      const project = this.projects.find(p => p.id === evaluation.projectId)
      if (project) {
        project.expertEvaluations.push(newEvaluation)
        
        // Recalculate NeoSanj score
        const scores = project.expertEvaluations.map(e => e.overallScore)
        project.neosanjScore = scores.reduce((sum, score) => sum + score, 0) / scores.length
      }
    },

    async approveProject(projectId: string) {
      const project = this.projects.find(p => p.id === projectId)
      if (project) {
        project.status = 'approved'
        project.updatedAt = new Date().toISOString()
      }
    },

    async rejectProject(projectId: string) {
      const project = this.projects.find(p => p.id === projectId)
      if (project) {
        project.status = 'rejected'
        project.updatedAt = new Date().toISOString()
      }
    },

  }
})
