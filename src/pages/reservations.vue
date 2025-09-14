<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('reservations.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          رزرو جاذبه‌ها، رستوران‌ها و خدمات جزیره کیش
        </p>
      </div>
      
      <UButton
        color="blue"
        class="glass-button-primary"
        @click="showMakeReservationModal = true"
      >
        <SvgIcon name="plus" :size="16" class="mr-2" />
        {{ $t('reservations.makeReservation') }}
      </UButton>
    </div>

    <!-- Categories -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <UCard
        v-for="category in categories"
        :key="category.id"
        class="glass-card-ios cursor-pointer hover:shadow-lg transition-ios"
        @click="selectedCategory = category.id"
      >
        <div class="text-center p-6">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
               :class="category.bgColor">
            <UIcon :name="category.icon" class="w-8 h-8" :class="category.iconColor" />
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">
            {{ category.name }}
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            {{ category.count }} مورد موجود
          </p>
        </div>
      </UCard>
    </div>

    <!-- My Reservations -->
    <UCard class="glass-card">
      <template #header>
        <h2 class="text-xl font-semibold">{{ $t('reservations.myReservations') }}</h2>
      </template>

      <div v-if="myReservations.length === 0" class="text-center py-12">
        <SvgIcon name="calendar" :size="64" class="text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          هنوز رزروی ندارید
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          برای شروع، اولین رزرو خود را ثبت کنید.
        </p>
        <UButton class="glass-button-primary" @click="showMakeReservationModal = true">
          {{ $t('reservations.makeReservation') }}
        </UButton>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="reservation in myReservations"
          :key="reservation.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-6"
        >
          <div class="flex items-start justify-between">
            <div class="flex items-start space-x-4 rtl:space-x-reverse">
              <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <UIcon :name="getCategoryIcon(reservation.category)" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {{ reservation.name }}
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p class="text-gray-600 dark:text-gray-400">{{ $t('reservations.bookingId') }}</p>
                    <p class="font-medium text-gray-900 dark:text-white">{{ reservation.bookingId }}</p>
                  </div>
                  <div>
                    <p class="text-gray-600 dark:text-gray-400">{{ $t('reservations.reservationDate') }}</p>
                    <p class="font-medium text-gray-900 dark:text-white">{{ formatDate(reservation.date) }}</p>
                  </div>
                  <div>
                    <p class="text-gray-600 dark:text-gray-400">{{ $t('reservations.reservationTime') }}</p>
                    <p class="font-medium text-gray-900 dark:text-white">{{ reservation.time }}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="text-right">
              <UBadge
                :color="getStatusColor(reservation.status)"
                variant="soft"
                size="lg"
              >
                {{ getReservationStatusLabel(reservation.status) }}
              </UBadge>
              <div class="mt-2">
                <UButton
                  variant="outline"
                  size="sm"
                  @click="showQRCode(reservation)"
                >
                  {{ $t('reservations.qrCode') }}
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UCard>

    <!-- Make Reservation Modal -->
    <UModal v-model="showMakeReservationModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('reservations.makeReservation') }}</h3>
        </template>

        <UForm @submit="handleMakeReservation" class="space-y-4">
          <UFormGroup :label="$t('reservations.category')" required>
            <USelectMenu
              v-model="newReservation.category"
              :options="categoryOptions"
              :placeholder="$t('reservations.selectCategory')"
            />
          </UFormGroup>

          <UFormGroup :label="$t('reservations.service')" required>
            <USelectMenu
              v-model="newReservation.service"
              :options="serviceOptions"
              :placeholder="$t('reservations.selectService')"
            />
          </UFormGroup>

          <div class="grid grid-cols-2 gap-4">
            <UFormGroup :label="$t('reservations.date')" required>
              <UInput
                v-model="newReservation.date"
                type="date"
                :min="new Date().toISOString().split('T')[0]"
              />
            </UFormGroup>

            <UFormGroup :label="$t('reservations.time')" required>
              <UInput
                v-model="newReservation.time"
                type="time"
              />
            </UFormGroup>
          </div>

          <UFormGroup :label="$t('reservations.numberOfPeople')" required>
            <UInput
              v-model.number="newReservation.people"
              type="number"
              min="1"
              max="10"
            />
          </UFormGroup>

          <UFormGroup :label="$t('reservations.specialRequests')">
            <UTextarea
              v-model="newReservation.requests"
              :placeholder="$t('reservations.specialRequestsPlaceholder')"
              rows="3"
            />
          </UFormGroup>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showMakeReservationModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handleMakeReservation"
              :loading="isMakingReservation"
              :disabled="!newReservation.category || !newReservation.service"
            >
              {{ $t('reservations.reserveNow') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>

    <!-- QR Code Modal -->
    <UModal v-model="showQRModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('reservations.qrCode') }}</h3>
        </template>

        <div class="text-center py-8">
          <div class="w-48 h-48 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center" role="img" aria-label="نمایش کد QR رزرو">
            <SvgIcon name="qr-code" :size="96" class="text-gray-400" />
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            این کد QR را در محل برای تأیید نشان دهید
          </p>
        </div>
      </UCard>
    </UModal>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

useHead({
  title: 'رزروها - نئومسکن',
  meta: [
    { name: 'description', content: 'رزرو جاذبه‌ها و خدمات گردشگری در کیش' }
  ]
})

// Reactive state
const selectedCategory = ref('all')
const showMakeReservationModal = ref(false)
const showQRModal = ref(false)
const isMakingReservation = ref(false)
const selectedReservation = ref(null)

const newReservation = reactive({
  category: '',
  service: '',
  date: '',
  time: '',
  people: 1,
  requests: ''
})

// Mock data
const categories = [
  {
    id: 'attractions',
    name: 'Attractions',
    icon: 'camera',
    count: 12,
    bgColor: 'bg-blue-100 dark:bg-blue-900',
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    id: 'restaurants',
    name: 'Restaurants',
    icon: 'utensils',
    count: 25,
    bgColor: 'bg-green-100 dark:bg-green-900',
    iconColor: 'text-green-600 dark:text-green-400'
  },
  {
    id: 'hotels',
    name: 'Hotels',
    icon: 'building-office-2',
    count: 8,
    bgColor: 'bg-purple-100 dark:bg-purple-900',
    iconColor: 'text-purple-600 dark:text-purple-400'
  },
  {
    id: 'transport',
    name: 'Transport',
    icon: 'truck',
    count: 15,
    bgColor: 'bg-orange-100 dark:bg-orange-900',
    iconColor: 'text-orange-600 dark:text-orange-400'
  }
]

const myReservations = ref([
  {
    id: '1',
    name: 'Kish Dolphin Park',
    category: 'attractions',
    bookingId: 'KDP-2024-001',
    date: '2024-03-15',
    time: '14:00',
    status: 'confirmed'
  },
  {
    id: '2',
    name: 'Marina Restaurant',
    category: 'restaurants',
    bookingId: 'MR-2024-002',
    date: '2024-03-16',
    time: '19:30',
    status: 'pending'
  }
])

const categoryOptions = [
  { label: 'Attractions', value: 'attractions' },
  { label: 'Restaurants', value: 'restaurants' },
  { label: 'Hotels', value: 'hotels' },
  { label: 'Transport', value: 'transport' }
]

const serviceOptions = [
  { label: 'Kish Dolphin Park', value: 'dolphin-park' },
  { label: 'Marina Restaurant', value: 'marina-restaurant' },
  { label: 'Kish Aquarium', value: 'aquarium' },
  { label: 'Beach Resort', value: 'beach-resort' }
]

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

// Utility functions
const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat(currentLocale.value === 'fa' ? 'fa-IR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(dateString))
}

const getCategoryIcon = (category: string): string => {
  const icons = {
    attractions: 'camera',
    restaurants: 'utensils',
    hotels: 'building-office-2',
    transport: 'truck'
  }
  return icons[category] || 'calendar'
}

const getStatusColor = (status: string): string => {
  const colors = {
    confirmed: 'green',
    pending: 'yellow',
    cancelled: 'red'
  }
  return colors[status] || 'gray'
}

const getReservationStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    confirmed: 'تأیید شده',
    pending: 'در انتظار',
    cancelled: 'لغو شده'
  }
  return labels[status] || status
}

// Methods
const handleMakeReservation = async () => {
  isMakingReservation.value = true

  try {
    const reservationsStore = useReservationsStore()
    const reservationData = {
      userId: 'user-2', // Demo tourist user
      name: serviceOptions.find(s => s.value === newReservation.service)?.label || 'Service',
      category: newReservation.category,
      date: newReservation.date,
      duration: 120, // Default 2 hours
      price: 500000, // Default price
      status: 'confirmed' as const
    }

    const result = await reservationsStore.createReservation(reservationData)

    if (result.success) {
      const reservation = result.reservation
      myReservations.value.unshift(reservation)

      const toast = useToast()
      toast.add({
        title: $t('auth.reservationConfirmed'),
        description: `${$t('auth.reservationConfirmed')} - ID: ${reservation.bookingId}`,
        color: 'green'
      })

      showMakeReservationModal.value = false
      
      // Reset form
      Object.keys(newReservation).forEach(key => {
        if (key === 'people') {
          newReservation[key] = 1
        } else {
          newReservation[key] = ''
        }
      })
    } else {
      throw new Error(result.error)
    }
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: $t('auth.reservationFailed'),
      description: $t('common.pleaseTryAgainLater'),
      color: 'red'
    })
  } finally {
    isMakingReservation.value = false
  }
}

const showQRCode = (reservation: any) => {
  selectedReservation.value = reservation
  showQRModal.value = true
}

// Lifecycle
onMounted(async () => {
  // Fetch reservations data
  const reservationsStore = useReservationsStore()
  await reservationsStore.fetchReservations('user-2') // Use demo tourist user ID
})
</script>
