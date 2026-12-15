import { useEffect } from 'react'

// Freezes the page (and hides its scrollbar) while something covers it, like the side menu.
// The gap the scrollbar leaves is filled with padding so nothing jumps sideways.
export const useScrollLock = (locked) => {
    useEffect(() => {
        if (!locked) return

        const root = document.documentElement
        const gap = window.innerWidth - root.clientWidth
        root.classList.add('scroll-locked')
        root.style.setProperty('--scrollbar-gap', `${gap}px`)

        return () => root.classList.remove('scroll-locked')
    }, [locked])
}
