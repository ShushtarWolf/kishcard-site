export default defineNuxtPlugin(() => {
  // In dev or on localhost environments, ensure no stale SW interferes
  const isLocalhost = typeof location !== 'undefined' && /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname)
  if (!process.dev && !isLocalhost) return
  if (!('serviceWorker' in navigator)) return

  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) reg.unregister().catch(() => {})
  }).catch(() => {})
})


