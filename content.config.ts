import { defineCollection, defineContentConfig } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'content',
      schema: {
        title: 'string',
        description: 'string',
        status: 'string',
        location: 'string',
        price: 'number',
        images: 'array',
        features: 'array',
        developer: 'string',
        completionDate: 'string',
        investmentType: 'string',
        returns: 'number',
        minInvestment: 'number'
      }
    }),
    jobs: defineCollection({
      type: 'content',
      schema: {
        title: 'string',
        company: 'string',
        location: 'string',
        type: 'string',
        salary: 'string',
        description: 'string',
        requirements: 'array',
        benefits: 'array',
        postedDate: 'string',
        deadline: 'string'
      }
    }),
    coupons: defineCollection({
      type: 'content',
      schema: {
        title: 'string',
        description: 'string',
        discount: 'string',
        code: 'string',
        validUntil: 'string',
        category: 'string',
        terms: 'string',
        image: 'string'
      }
    }),
    docs: defineCollection({
      type: 'content',
      schema: {
        title: 'string',
        description: 'string',
        category: 'string',
        tags: 'array',
        published: 'boolean'
      }
    }),
    guide: defineCollection({
      type: 'content',
      schema: {
        title: 'string',
        description: 'string',
        category: 'string',
        difficulty: 'string',
        estimatedTime: 'string',
        prerequisites: 'array'
      }
    })
  }
})
