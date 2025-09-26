// Write custom JavaScript here.
// You may ignore this file and delete if if JavaScript is not required for your challenge.
const triggers = document.querySelectorAll('.tooltip-trigger')
triggers.forEach(trigger => {
  const tooltipText = trigger.dataset.tooltip
  if (tooltipText) {
    const tooltip = document.createElement('span')
    tooltip.textContent = tooltipText
    tooltip.className = 'absolute z-1000 px-3 py-2 rounded-lg bg-neutral-950 text-white text-xs font-medium opacity-0 pointer-events-none whitespace-nowrap transition-opacity duration-300 before:content-[""] before:absolute before:border-x-8 before:border-y-6 before:border-transparent'
    trigger.append(tooltip)
  
    trigger.addEventListener('mouseenter', () => {
      showTooltip(trigger, tooltip)
    })

    trigger.addEventListener('mouseleave', () => {
      hideTooltip(tooltip)
    })
  }
})

function showTooltip(trigger, tooltip) {
  const position = trigger.dataset.position || 'top-center'
  const positionClasses = {
    'none': 'bottom-full left-1/2 -translate-x-1/2 mb-1.5 before:hidden',
    'top-start': 'bottom-full left-0 mb-1.5 before:border-t-neutral-950 before:top-full',
    'top-center': 'bottom-full left-1/2 -translate-x-1/2 mb-1.5 before:border-t-neutral-950 before:top-full before:left-1/2 before:-translate-x-1/2',
    'top-end': 'bottom-full right-0 mb-1.5 before:border-t-neutral-950 before:top-full before:right-3',
    'left': 'right-full top-1/2 -translate-y-1/2 mr-2 before:left-full before:top-1/2 before:-translate-y-1/2 before:border-l-neutral-950',
    'right': 'left-full top-1/2 -translate-y-1/2 ml-2 before:right-full before:top-1/2 before:-translate-y-1/2 before:border-r-neutral-950',
    'bottom-start': 'top-full left-0 mt-1.5 before:border-b-neutral-950 before:bottom-full',
    'bottom-center': 'top-full left-1/2 -translate-x-1/2 mt-1.5 before:border-b-neutral-950 before:bottom-full before:left-1/2 before:-translate-x-1/2',
    'bottom-end': 'top-full right-0 mt-1.5 before:border-b-neutral-950 before:bottom-full before:right-3',
  }
  tooltip.classList.remove('opacity-0')
  tooltip.classList.add(...(positionClasses[position] ?? positionClasses['top-center']).split(' '), 'opacity-100')
}

function hideTooltip(tooltip) {
  tooltip.classList.remove('opacity-100')
  tooltip.classList.add('opacity-0')
}
