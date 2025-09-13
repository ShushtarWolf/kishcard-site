<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
    <!-- Header -->
    <div class="glass-header">
      <div class="glass-grid py-6">
        <div class="wg-lg">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4 rtl:space-x-reverse">
              <NuxtLink 
                to="/dashboard" 
                class="p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                :aria-label="$t('common.back')"
              >
                <SvgIcon name="arrow-left" :size="20" />
              </NuxtLink>
              <div>
                <h1 class="wg-title text-2xl font-bold text-white">
                  {{ $t('notifications.title') }}
                </h1>
                <p class="wg-sub text-white text-sm">
                  {{ $t('notifications.subtitle') }}
                </p>
              </div>
            </div>
            
            <!-- Actions -->
            <div class="flex items-center space-x-2 rtl:space-x-reverse">
              <UButton
                variant="ghost"
                size="sm"
                @click="markAllAsRead"
                :disabled="unreadCount === 0"
                class="text-white hover:text-blue-200"
              >
                <template #leading>
                  <SvgIcon name="check" :size="16" />
                </template>
                {{ $t('notifications.markAllRead') }}
              </UButton>
              
              <UButton
                variant="ghost"
                size="sm"
                @click="refreshNotifications"
                class="text-white hover:text-blue-200"
              >
                <template #leading>
                  <SvgIcon name="arrow-path" :size="16" />
                </template>
                {{ $t('common.refresh') }}
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="glass-grid py-8">
      <div class="wg-lg">
        <!-- Loading State -->
        <div v-if="loading" class="text-center py-12">
          <div class="inline-flex items-center space-x-2 rtl:space-x-reverse">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span class="text-gray-600 dark:text-gray-400">{{ $t('common.loading') }}</span>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="notifications.length === 0" class="text-center py-12">
          <div class="glass-card-ios p-8 max-w-md mx-auto">
            <div class="icon-round w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <SvgIcon name="bell" :size="32" class="text-gray-400" />
            </div>
            <h3 class="wg-title text-lg font-semibold text-white mb-2">
              {{ $t('notifications.noNotifications') }}
            </h3>
            <p class="wg-sub text-white text-sm">
              {{ $t('notifications.noNotificationsDesc') }}
            </p>
          </div>
        </div>

        <!-- Notifications List -->
        <div v-else class="space-y-4">
          <div
            v-for="notification in notifications"
            :key="notification.id"
            class="glass-card-ios p-6 cursor-pointer transition-all duration-200 hover:shadow-lg"
            :class="notification.unread ? 'notification-unread' : 'notification-read'"
            @click="toggleNotification(notification)"
          >
            <div class="flex items-start space-x-4 rtl:space-x-reverse">
              <!-- Icon -->
              <div class="flex-shrink-0">
                <div 
                  class="w-10 h-10 rounded-lg flex items-center justify-center"
                  :class="getNotificationIconClass(notification.type)"
                >
                  <SvgIcon :name="getNotificationIcon(notification.type)" :size="20" />
                </div>
              </div>

              <!-- Content -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <p class="text-base font-semibold text-white mb-2">
                      {{ notification.message }}
                    </p>
                    <div class="flex items-center space-x-4 rtl:space-x-reverse text-xs text-gray-400">
                      <span>{{ formatDate(notification.date) }}</span>
                      <span class="capitalize">{{ $t(`notifications.types.${notification.type}`) }}</span>
                    </div>
                  </div>

                  <!-- Actions -->
                  <div class="flex items-center space-x-2 rtl:space-x-reverse">
                    <!-- Unread indicator -->
                    <div 
                      v-if="notification.unread" 
                      class="w-2 h-2 bg-blue-500 rounded-full"
                    ></div>
                    
                    <!-- Mark as read button -->
                    <UButton
                      v-if="notification.unread"
                      variant="ghost"
                      size="xs"
                      @click.stop="markAsRead(notification.id)"
                      class="text-gray-400 hover:text-white"
                    >
                      <template #leading>
                        <SvgIcon name="check" :size="12" />
                      </template>
                    </UButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div v-if="hasMore" class="text-center mt-8">
          <UButton
            variant="outline"
            @click="loadMore"
            :loading="loadingMore"
            class="btn-ios"
          >
            {{ $t('common.loadMore') }}
          </UButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
useHead({
  title: 'Notifications - NeoMaskan',
  meta: [
    { name: 'description', content: 'View and manage your notifications' }
  ]
})

// Require authentication
definePageMeta({
  middleware: 'auth'
})

// Get user data
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

// Reactive state
const loading = ref(true)
const loadingMore = ref(false)
const notifications = ref<any[]>([])
const hasMore = ref(true)
const page = ref(1)

// Computed properties
const unreadCount = computed(() => 
  notifications.value.filter(n => n.unread).length
)

// Methods
const loadNotifications = async (pageNum = 1) => {
  try {
    if (pageNum === 1) {
      loading.value = true
    } else {
      loadingMore.value = true
    }

    // Simulate API call - replace with actual API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockNotifications = [
      {
        id: '1',
        title: 'Payment Reminder',
        message: 'Your installment payment is due in 3 days',
        date: new Date().toISOString(),
        unread: true,
        type: 'payment'
      },
      {
        id: '2',
        title: 'Investment Return',
        message: 'You received a return from Complex A investment',
        date: new Date(Date.now() - 86400000).toISOString(),
        unread: true,
        type: 'investment'
      },
      {
        id: '3',
        title: 'New Project Available',
        message: 'Mall project is now open for investment',
        date: new Date(Date.now() - 172800000).toISOString(),
        unread: false,
        type: 'system'
      },
      {
        id: '4',
        title: 'Reservation Confirmed',
        message: 'Your hotel reservation has been confirmed',
        date: new Date(Date.now() - 259200000).toISOString(),
        unread: false,
        type: 'reservation'
      }
    ]

    if (pageNum === 1) {
      notifications.value = mockNotifications
    } else {
      notifications.value.push(...mockNotifications)
    }

    // Simulate pagination
    hasMore.value = pageNum < 3
    page.value = pageNum

  } catch (error) {
    console.error('Error loading notifications:', error)
  } finally {
    loading.value = false
    loadingMore.value = false
  }
}

const loadMore = () => {
  loadNotifications(page.value + 1)
}

const refreshNotifications = () => {
  page.value = 1
  loadNotifications(1)
}

const markAsRead = (notificationId: string) => {
  const notification = notifications.value.find(n => n.id === notificationId)
  if (notification) {
    notification.unread = false
  }
}

const markAllAsRead = () => {
  notifications.value.forEach(notification => {
    notification.unread = false
  })
}

const toggleNotification = (notification: any) => {
  if (notification.unread) {
    markAsRead(notification.id)
  }
}

const getNotificationIcon = (type: string): string => {
  const icons: Record<string, string> = {
    payment: 'credit-card',
    investment: 'chart-bar',
    system: 'cog-6-tooth',
    reservation: 'calendar',
    security: 'shield-check',
    update: 'arrow-path'
  }
  return icons[type] || 'bell'
}

const getNotificationIconClass = (type: string): string => {
  const classes: Record<string, string> = {
    payment: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
    investment: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
    system: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    reservation: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
    security: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
    update: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'
  }
  return classes[type] || 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) {
    return 'Just now'
  } else if (diffInHours < 24) {
    return `${diffInHours}h ago`
  } else if (diffInHours < 48) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString()
  }
}

// Load notifications on mount
onMounted(() => {
  loadNotifications()
})
</script>

<style scoped>
.notification-unread {
  border-left: 4px solid #3b82f6;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%);
}

.notification-read {
  opacity: 0.8;
}

.notification-read:hover {
  opacity: 1;
}
</style>
