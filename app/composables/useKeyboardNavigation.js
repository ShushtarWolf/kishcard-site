/**
 * Composable for keyboard navigation support
 * Provides utilities for handling keyboard events and focus management
 */

export const useKeyboardNavigation = () => {
  /**
   * Handle Enter and Space key events for clickable elements
   * @param {Function} handler - The function to call when key is pressed
   * @param {Event} event - The keyboard event
   */
  const handleKeydown = (handler, event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handler()
    }
  }

  /**
   * Create keyboard event handlers for interactive elements
   * @param {Function} handler - The function to call
   * @returns {Object} Event handlers object
   */
  const createKeyboardHandlers = (handler) => ({
    onKeydown: (event) => handleKeydown(handler, event)
  })

  /**
   * Focus management utilities
   */
  const focusManagement = {
    /**
     * Focus the first focusable element in a container
     * @param {HTMLElement} container - The container element
     */
    focusFirst: (container) => {
      const focusable = container.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (focusable) {
        focusable.focus()
      }
    },

    /**
     * Focus the last focusable element in a container
     * @param {HTMLElement} container - The container element
     */
    focusLast: (container) => {
      const focusable = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length > 0) {
        focusable[focusable.length - 1].focus()
      }
    },

    /**
     * Trap focus within a container (for modals, dropdowns, etc.)
     * @param {HTMLElement} container - The container element
     * @param {Event} event - The keyboard event
     */
    trapFocus: (container, event) => {
      if (event.key === 'Tab') {
        const focusable = container.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const firstFocusable = focusable[0]
        const lastFocusable = focusable[focusable.length - 1]

        if (event.shiftKey) {
          if (document.activeElement === firstFocusable) {
            event.preventDefault()
            lastFocusable.focus()
          }
        } else {
          if (document.activeElement === lastFocusable) {
            event.preventDefault()
            firstFocusable.focus()
          }
        }
      }
    }
  }

  /**
   * Skip link functionality for screen readers
   * @param {string} targetId - The ID of the target element
   */
  const createSkipLink = (targetId) => {
    const skipLink = document.createElement('a')
    skipLink.href = `#${targetId}`
    skipLink.textContent = 'Skip to main content'
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50'
    skipLink.addEventListener('click', (e) => {
      e.preventDefault()
      const target = document.getElementById(targetId)
      if (target) {
        target.focus()
        target.scrollIntoView()
      }
    })
    return skipLink
  }

  return {
    handleKeydown,
    createKeyboardHandlers,
    focusManagement,
    createSkipLink
  }
}
