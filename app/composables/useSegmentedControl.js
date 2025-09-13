/**
 * Liquid Glass Segmented Control Composable
 * Provides functionality for sliding thumb animation and state management
 */

export const useSegmentedControl = () => {
  /**
   * Initialize a segmented control
   * @param {string} selector - CSS selector for the segmented control
   * @param {Object} options - Configuration options
   */
  const initSegmentedControl = (selector, options = {}) => {
    const {
      initialIndex = 0,
      onSelect = null,
      animationDuration = 300,
      springEasing = 'cubic-bezier(0.4, 0, 0.2, 1)'
    } = options

    const container = document.querySelector(selector)
    if (!container) {
      console.warn(`Segmented control not found: ${selector}`)
      return null
    }

    const track = container.querySelector('.lg-seg-track')
    const thumb = container.querySelector('.lg-seg-thumb')
    const buttons = container.querySelectorAll('.lg-seg-button')

    if (!track || !thumb || buttons.length === 0) {
      console.warn(`Invalid segmented control structure: ${selector}`)
      return null
    }

    let currentIndex = initialIndex
    let isAnimating = false

    // Set initial state
    updateThumbPosition(currentIndex)
    updateButtonStates(currentIndex)

    // Add click handlers
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        if (isAnimating || index === currentIndex) return
        
        selectIndex(index)
      })
    })

    /**
     * Update thumb position with spring animation
     * @param {number} index - Target button index
     */
    const updateThumbPosition = (index) => {
      if (!thumb || !track) return

      const button = buttons[index]
      if (!button) return

      const trackRect = track.getBoundingClientRect()
      const buttonRect = button.getBoundingClientRect()
      
      // Calculate position relative to track
      const left = buttonRect.left - trackRect.left
      const width = buttonRect.width

      // Update thumb dimensions and position
      thumb.style.width = `${width}px`
      thumb.style.transform = `translateX(${left}px)`
    }

    /**
     * Update button active states
     * @param {number} activeIndex - Index of active button
     */
    const updateButtonStates = (activeIndex) => {
      buttons.forEach((button, index) => {
        if (index === activeIndex) {
          button.classList.add('active')
          button.setAttribute('aria-selected', 'true')
        } else {
          button.classList.remove('active')
          button.setAttribute('aria-selected', 'false')
        }
      })
    }

    /**
     * Select a specific index
     * @param {number} index - Target index
     */
    const selectIndex = (index) => {
      if (index < 0 || index >= buttons.length || isAnimating) return

      isAnimating = true
      currentIndex = index

      // Update button states immediately
      updateButtonStates(index)

      // Animate thumb position
      updateThumbPosition(index)

      // Call callback if provided
      if (onSelect && typeof onSelect === 'function') {
        onSelect(index, buttons[index])
      }

      // Reset animation flag after animation completes
      setTimeout(() => {
        isAnimating = false
      }, animationDuration)
    }

    /**
     * Get current selected index
     */
    const getCurrentIndex = () => currentIndex

    /**
     * Get current selected button element
     */
    const getCurrentButton = () => buttons[currentIndex]

    /**
     * Update thumb position on window resize
     */
    const handleResize = () => {
      updateThumbPosition(currentIndex)
    }

    // Add resize listener
    window.addEventListener('resize', handleResize)

    // Return control interface
    return {
      selectIndex,
      getCurrentIndex,
      getCurrentButton,
      destroy: () => {
        window.removeEventListener('resize', handleResize)
        buttons.forEach(button => {
          button.removeEventListener('click', selectIndex)
        })
      }
    }
  }

  /**
   * Initialize multiple segmented controls
   * @param {Array} selectors - Array of CSS selectors
   * @param {Object} options - Configuration options
   */
  const initMultipleSegmentedControls = (selectors, options = {}) => {
    return selectors.map(selector => 
      initSegmentedControl(selector, options)
    ).filter(Boolean)
  }

  /**
   * Create a segmented control programmatically
   * @param {Array} items - Array of button items
   * @param {Object} options - Configuration options
   */
  const createSegmentedControl = (items, options = {}) => {
    const {
      containerClass = 'lg-seg',
      trackClass = 'lg-seg-track',
      thumbClass = 'lg-seg-thumb',
      buttonClass = 'lg-seg-button',
      size = 'md', // sm, md, lg, xl
      color = 'default', // default, primary, secondary, success, warning, error
      initialIndex = 0,
      onSelect = null
    } = options

    // Create container
    const container = document.createElement('div')
    container.className = `${containerClass} ${size !== 'md' ? `lg-seg-${size}` : ''} ${color !== 'default' ? `lg-seg-${color}` : ''}`
    container.setAttribute('role', 'tablist')

    // Create track
    const track = document.createElement('div')
    track.className = trackClass

    // Create thumb
    const thumb = document.createElement('div')
    thumb.className = thumbClass

    // Create buttons
    const buttons = items.map((item, index) => {
      const button = document.createElement('button')
      button.className = buttonClass
      button.textContent = item.text || item.label || item
      button.setAttribute('role', 'tab')
      button.setAttribute('aria-selected', index === initialIndex ? 'true' : 'false')
      button.setAttribute('tabindex', index === initialIndex ? '0' : '-1')
      
      if (index === initialIndex) {
        button.classList.add('active')
      }

      return button
    })

    // Assemble structure
    track.appendChild(thumb)
    buttons.forEach(button => track.appendChild(button))
    container.appendChild(track)

    // Initialize functionality
    const control = initSegmentedControl(container, { initialIndex, onSelect })

    return {
      element: container,
      control
    }
  }

  return {
    initSegmentedControl,
    initMultipleSegmentedControls,
    createSegmentedControl
  }
}

/**
 * Auto-initialize segmented controls on page load
 */
export const autoInitSegmentedControls = () => {
  const { initMultipleSegmentedControls } = useSegmentedControl()
  
  // Find all segmented controls on the page
  const selectors = Array.from(document.querySelectorAll('.lg-seg'))
    .map(el => `#${el.id}` || `.${el.className.split(' ')[0]}`)
    .filter((selector, index, self) => self.indexOf(selector) === index)

  if (selectors.length > 0) {
    return initMultipleSegmentedControls(selectors)
  }

  return []
}

// Auto-initialize on DOM ready
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInitSegmentedControls)
  } else {
    autoInitSegmentedControls()
  }
}
