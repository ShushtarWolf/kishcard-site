// API utility functions for fetching data from mocked JSON endpoints

export interface ApiResponse<T> {
  data: T
  success: boolean
  error?: string
}

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message)
    this.name = 'ApiError'
  }
}

// Base API fetch function
async function apiFetch<T>(endpoint: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`/api/${endpoint}`)
    
    if (!response.ok) {
      throw new ApiError(`HTTP error! status: ${response.status}`, response.status)
    }
    
    const data = await response.json()
    
    return {
      data,
      success: true
    }
  } catch (error) {
    console.error(`API Error fetching ${endpoint}:`, error)
    
    return {
      data: null as T,
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

// Projects API
export const projectsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('projects.json')
  },
  
  async getById(id: string): Promise<ApiResponse<any>> {
    const response = await apiFetch<any[]>('projects.json')
    if (response.success) {
      const project = response.data.find(p => p.id === id)
      if (project) {
        return { data: project, success: true }
      } else {
        return { data: null, success: false, error: 'Project not found' }
      }
    }
    return response
  }
}

// Users API
export const usersApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('users.json')
  },
  
  async getById(id: string): Promise<ApiResponse<any>> {
    const response = await apiFetch<any[]>('users.json')
    if (response.success) {
      const user = response.data.find(u => u.id === id)
      if (user) {
        return { data: user, success: true }
      } else {
        return { data: null, success: false, error: 'User not found' }
      }
    }
    return response
  }
}

// Transactions API
export const transactionsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('transactions.json')
  },
  
  async getByUserId(userId: string): Promise<ApiResponse<any[]>> {
    const response = await apiFetch<any[]>('transactions.json')
    if (response.success) {
      const userTransactions = response.data.filter(t => t.userId === userId)
      return { data: userTransactions, success: true }
    }
    return response
  }
}

// Investments API
export const investmentsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('investments.json')
  },
  
  async getByUserId(userId: string): Promise<ApiResponse<any[]>> {
    const response = await apiFetch<any[]>('investments.json')
    if (response.success) {
      const userInvestments = response.data.filter(i => i.userId === userId)
      return { data: userInvestments, success: true }
    }
    return response
  }
}

// Installments API
export const installmentsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('installments.json')
  },
  
  async getByUserId(userId: string): Promise<ApiResponse<any[]>> {
    const response = await apiFetch<any[]>('installments.json')
    if (response.success) {
      const userInstallments = response.data.filter(i => i.userId === userId)
      return { data: userInstallments, success: true }
    }
    return response
  }
}

// Jobs API
export const jobsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('jobs.json')
  },
  
  async getById(id: string): Promise<ApiResponse<any>> {
    const response = await apiFetch<any[]>('jobs.json')
    if (response.success) {
      const job = response.data.find(j => j.id === id)
      if (job) {
        return { data: job, success: true }
      } else {
        return { data: null, success: false, error: 'Job not found' }
      }
    }
    return response
  }
}

// Coupons API
export const couponsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('coupons.json')
  },
  
  async getById(id: string): Promise<ApiResponse<any>> {
    const response = await apiFetch<any[]>('coupons.json')
    if (response.success) {
      const coupon = response.data.find(c => c.id === id)
      if (coupon) {
        return { data: coupon, success: true }
      } else {
        return { data: null, success: false, error: 'Coupon not found' }
      }
    }
    return response
  }
}

// Reservations API
export const reservationsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('reservations.json')
  },
  
  async getByUserId(userId: string): Promise<ApiResponse<any[]>> {
    const response = await apiFetch<any[]>('reservations.json')
    if (response.success) {
      const userReservations = response.data.filter(r => r.userId === userId)
      return { data: userReservations, success: true }
    }
    return response
  }
}

// Notifications API
export const notificationsApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    return apiFetch('notifications.json')
  },
  
  async getByUserId(userId: string): Promise<ApiResponse<any[]>> {
    const response = await apiFetch<any[]>('notifications.json')
    if (response.success) {
      const userNotifications = response.data.filter(n => n.userId === userId)
      return { data: userNotifications, success: true }
    }
    return response
  }
}

// Simulate API operations (for actions like invest, pay, etc.)
export const operationsApi = {
  async investInProject(projectId: string, units: number, userId: string): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful investment
    const investment = {
      id: `inv-${Date.now()}`,
      userId,
      projectId,
      units,
      amount: units * 1000000, // Mock sukuk price
      date: new Date().toISOString(),
      status: 'active',
      expectedReturn: units * 1000000 * 0.18 // Mock 18% ROI
    }
    
    return {
      data: investment,
      success: true
    }
  },
  
  async addFunds(amount: number, method: string, userId: string): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful transaction
    const transaction = {
      id: `txn-${Date.now()}`,
      userId,
      type: 'credit',
      amount,
      description: 'Wallet Top-up',
      reference: `TXN-${Date.now()}`,
      status: 'completed',
      date: new Date().toISOString(),
      method
    }
    
    return {
      data: transaction,
      success: true
    }
  },
  
  async payInstallment(installmentId: string, userId: string): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful payment
    const payment = {
      id: `pay-${Date.now()}`,
      installmentId,
      userId,
      amount: 500000, // Mock amount
      date: new Date().toISOString(),
      status: 'completed'
    }
    
    return {
      data: payment,
      success: true
    }
  },
  
  async createReservation(reservationData: any): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful reservation
    const reservation = {
      id: `res-${Date.now()}`,
      ...reservationData,
      bookingId: `BK-${Date.now()}`,
      qrCode: `QR-${Date.now()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }
    
    return {
      data: reservation,
      success: true
    }
  },

  async submitPayment(paymentData: any): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock successful payment
    const payment = {
      id: `pay-${Date.now()}`,
      ...paymentData,
      reference: `PAY-${Date.now()}`,
      status: 'completed',
      createdAt: new Date().toISOString()
    }
    
    return {
      data: payment,
      success: true
    }
  },

  async submitProject(projectData: any): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock successful project submission
    const project = {
      id: `proj-${Date.now()}`,
      ...projectData,
      status: 'pending',
      fundingRaised: 0,
      availableUnits: Math.floor(projectData.fundingTarget / 1000000), // Mock units
      sukukPrice: 1000000, // Mock sukuk price
      totalUnits: Math.floor(projectData.fundingTarget / 1000000),
      images: [],
      documents: [],
      expertEvaluations: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    return {
      data: project,
      success: true
    }
  },

  async fetchDiscounts(): Promise<ApiResponse<any[]>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock discount data
    const discounts = [
      {
        id: '1',
        title: 'تخفیف رستوران‌های کیش',
        description: '20% تخفیف در تمام رستوران‌های جزیره کیش',
        discount: 20,
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'restaurant',
        terms: 'حداقل سفارش 100,000 ریال'
      },
      {
        id: '2',
        title: 'تخفیف هتل‌های لوکس',
        description: '15% تخفیف در اقامت هتل‌های 5 ستاره',
        discount: 15,
        validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'hotel',
        terms: 'حداقل 2 شب اقامت'
      },
      {
        id: '3',
        title: 'تخفیف جاذبه‌های گردشگری',
        description: '25% تخفیف در ورودی جاذبه‌های گردشگری',
        discount: 25,
        validUntil: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'attraction',
        terms: 'فقط برای بازدیدکنندگان'
      }
    ]
    
    return {
      data: discounts,
      success: true
    }
  },

  async claimDiscount(discountId: string, userId: string): Promise<ApiResponse<any>> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock successful discount claim
    const claim = {
      id: `claim-${Date.now()}`,
      discountId,
      userId,
      code: `DISC-${Date.now()}`,
      status: 'active',
      claimedAt: new Date().toISOString()
    }
    
    return {
      data: claim,
      success: true
    }
  }
}
