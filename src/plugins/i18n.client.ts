export default defineNuxtPlugin(() => {
  const { $i18n } = useNuxtApp()
  
  // Ensure Farsi is set as default on client side
  if (process.client) {
    // Set document direction and language
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'fa'
    
    // Force set locale to Farsi if not already set
    if ($i18n.locale.value !== 'fa') {
      $i18n.setLocale('fa')
    }
  }
})
