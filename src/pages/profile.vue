<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        {{ $t('profile.title') }}
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        مدیریت اطلاعات شخصی و تنظیمات حساب کاربری
      </p>
    </div>

    <!-- Profile Card -->
    <UCard class="glass-card">
      <div class="flex items-center space-x-6 rtl:space-x-reverse">
        <UAvatar
          :alt="user?.firstName || 'کاربر'"
          size="xl"
          :icon="getUserIcon(user?.role)"
        />
        <div class="flex-1">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ user?.firstName }} {{ user?.lastName }}
          </h2>
          <p class="text-gray-600 dark:text-gray-400">
            {{ user?.email }}
          </p>
          <div class="flex items-center space-x-2 rtl:space-x-reverse mt-2">
            <UBadge
              :color="getRoleColor(user?.role)"
              variant="soft"
              size="lg"
            >
              {{ $t(`auth.${user?.role}`) }}
            </UBadge>
            <UBadge
              v-if="user?.isVerified"
              color="green"
              variant="soft"
              size="lg"
            >
              Verified
            </UBadge>
          </div>
        </div>
        <UButton
          variant="outline"
          class="glass-button-primary"
          @click="showEditProfileModal = true"
        >
          {{ $t('common.edit') }}
        </UButton>
      </div>
    </UCard>

    <!-- Profile Information -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Personal Information -->
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('profile.personalInfo') }}</h3>
        </template>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('profile.firstName') }}</p>
              <p class="font-medium text-gray-900 dark:text-white">{{ user?.firstName }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('profile.lastName') }}</p>
              <p class="font-medium text-gray-900 dark:text-white">{{ user?.lastName }}</p>
            </div>
          </div>

          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('auth.email') }}</p>
            <p class="font-medium text-gray-900 dark:text-white">{{ user?.email }}</p>
          </div>

          <div v-if="user?.phone">
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('auth.phone') }}</p>
            <p class="font-medium text-gray-900 dark:text-white">{{ user?.phone }}</p>
          </div>

          <div v-if="user?.kishCardId">
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('auth.kishCard') }}</p>
            <p class="font-medium text-gray-900 dark:text-white">{{ user?.kishCardId }}</p>
          </div>

          <div v-if="user?.nationalId">
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('auth.nationalId') }}</p>
            <p class="font-medium text-gray-900 dark:text-white">{{ user?.nationalId }}</p>
          </div>
        </div>
      </UCard>

      <!-- Account Statistics -->
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">Account Statistics</h3>
        </template>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-gray-600 dark:text-gray-400">Member Since</span>
            <span class="font-medium text-gray-900 dark:text-white">
              {{ formatDate(user?.createdAt) }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-gray-600 dark:text-gray-400">Last Login</span>
            <span class="font-medium text-gray-900 dark:text-white">
              {{ formatDate(user?.lastLogin) }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-gray-600 dark:text-gray-400">Account Status</span>
            <UBadge
              :color="user?.isVerified ? 'green' : 'yellow'"
              variant="soft"
            >
              {{ user?.isVerified ? 'Active' : 'Pending Verification' }}
            </UBadge>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Security Settings -->
    <UCard class="glass-card">
      <template #header>
        <h3 class="text-lg font-semibold">{{ $t('profile.security') }}</h3>
      </template>

      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white">Password</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Last changed 3 months ago
            </p>
          </div>
          <UButton
            variant="outline"
            class="glass-button-primary"
            @click="showChangePasswordModal = true"
          >
            {{ $t('profile.changePassword') }}
          </UButton>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Add an extra layer of security to your account
            </p>
          </div>
          <UButton
            variant="outline"
            class="glass-button-primary"
            @click="toggle2FA"
          >
            {{ twoFactorEnabled ? 'Disable' : 'Enable' }} 2FA
          </UButton>
        </div>
      </div>
    </UCard>

    <!-- Edit Profile Modal -->
    <UModal v-model="showEditProfileModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('profile.personalInfo') }}</h3>
        </template>

        <UForm @submit="handleUpdateProfile" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UFormGroup :label="$t('profile.firstName')" required>
              <UInput
                v-model="editForm.firstName"
                :placeholder="$t('profile.firstName')"
              />
            </UFormGroup>

            <UFormGroup :label="$t('profile.lastName')" required>
              <UInput
                v-model="editForm.lastName"
                :placeholder="$t('profile.lastName')"
              />
            </UFormGroup>
          </div>

          <UFormGroup :label="$t('auth.email')" required>
            <UInput
              v-model="editForm.email"
              type="email"
              :placeholder="$t('auth.email')"
            />
          </UFormGroup>

          <UFormGroup :label="$t('auth.phone')">
            <UInput
              v-model="editForm.phone"
              type="tel"
              :placeholder="$t('auth.phone')"
            />
          </UFormGroup>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showEditProfileModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handleUpdateProfile"
              :loading="isUpdating"
            >
              {{ $t('profile.saveChanges') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>

    <!-- Change Password Modal -->
    <UModal v-model="showChangePasswordModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('profile.changePassword') }}</h3>
        </template>

        <UForm @submit="handleChangePassword" class="space-y-4">
          <UFormGroup :label="$t('profile.currentPassword')" required>
            <UInput
              v-model="passwordForm.currentPassword"
              type="password"
              :placeholder="$t('profile.currentPassword')"
            />
          </UFormGroup>

          <UFormGroup :label="$t('profile.newPassword')" required>
            <UInput
              v-model="passwordForm.newPassword"
              type="password"
              :placeholder="$t('profile.newPassword')"
            />
          </UFormGroup>

          <UFormGroup :label="$t('profile.confirmNewPassword')" required>
            <UInput
              v-model="passwordForm.confirmPassword"
              type="password"
              :placeholder="$t('profile.confirmNewPassword')"
            />
          </UFormGroup>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showChangePasswordModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handleChangePassword"
              :loading="isChangingPassword"
            >
              {{ $t('profile.changePassword') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

// Stores
const { user, updateProfile } = useAuthStore()

// Reactive state
const showEditProfileModal = ref(false)
const showChangePasswordModal = ref(false)
const isUpdating = ref(false)
const isChangingPassword = ref(false)
const twoFactorEnabled = ref(false)

const editForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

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

const getRoleColor = (role: string): string => {
  const colors = {
    resident: 'blue',
    tourist: 'green',
    admin: 'red'
  }
  return colors[role] || 'gray'
}

const getUserIcon = (role: string): string => {
  const icons = {
    resident: 'home',
    tourist: 'camera',
    admin: 'cog-6-tooth'
  }
  return icons[role] || 'user'
}

// Methods
const handleUpdateProfile = async () => {
  isUpdating.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    updateProfile({
      firstName: editForm.firstName,
      lastName: editForm.lastName,
      email: editForm.email,
      phone: editForm.phone
    })

    const toast = useToast()
    toast.add({
      title: $t('auth.profileUpdated'),
      description: $t('auth.profileUpdated'),
      color: 'green'
    })

    showEditProfileModal.value = false
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: $t('auth.updateFailed'),
      description: $t('common.pleaseTryAgainLater'),
      color: 'red'
    })
  } finally {
    isUpdating.value = false
  }
}

const handleChangePassword = async () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    const toast = useToast()
    toast.add({
      title: 'Password Mismatch',
      description: 'New passwords do not match',
      color: 'red'
    })
    return
  }

  isChangingPassword.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const toast = useToast()
    toast.add({
      title: 'Password Changed',
      description: 'Your password has been changed successfully',
      color: 'green'
    })

    showChangePasswordModal.value = false
    
    // Reset form
    Object.keys(passwordForm).forEach(key => {
      passwordForm[key] = ''
    })
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: 'Password Change Failed',
      description: 'Please try again later',
      color: 'red'
    })
  } finally {
    isChangingPassword.value = false
  }
}

const toggle2FA = () => {
  twoFactorEnabled.value = !twoFactorEnabled.value
  
  const toast = useToast()
  toast.add({
    title: twoFactorEnabled.value ? '2FA Enabled' : '2FA Disabled',
    description: `Two-factor authentication has been ${twoFactorEnabled.value ? 'enabled' : 'disabled'}`,
    color: twoFactorEnabled.value ? 'green' : 'orange'
  })
}

// Lifecycle
onMounted(() => {
  // Initialize edit form with current user data
  if (user.value) {
    editForm.firstName = user.value.firstName
    editForm.lastName = user.value.lastName
    editForm.email = user.value.email
    editForm.phone = user.value.phone || ''
  }
})
</script>
