import { useContext, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

const GRACE = 200             // moving between pages: skip the loader if everything is ready this fast
const SETTINGS_WAIT = 8000    // a sleeping server shouldn't hold back a page that doesn't need it
const MAX_WAIT = 25000        // never trap someone on a very bad connection

// every photo in the part of the page you can see has arrived (or failed for good)
const photosShowing = () => {
    const frame = document.querySelector('.wallpaper-frame')
    if (frame && !frame.querySelector('.wallpaper-current')) return false

    return [...document.querySelectorAll('.app-shell img, .closed img')].every((img) => {
        const box = img.getBoundingClientRect()
        const onScreen = box.width > 0 && box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth
        return !onScreen || img.complete
    })
}

// true while the page you're on is still waiting for its products or photos
export const usePageLoading = () => {

    const { pathname } = useLocation()
    const { settings, settingsLoaded, productsLoading } = useContext(ShopContext)

    const [loading, setLoading] = useState(true)

    // read the latest values inside the timer without restarting it
    const data = useRef({})
    data.current = { settingsLoaded, productsLoading, knowsIfOpen: settings.siteOpen !== undefined }

    useEffect(() => {
        const start = Date.now()
        let timer
        let readyChecks = 0   // ready twice in a row, because a page's photos are added a moment after the page

        const check = () => {
            const waited = Date.now() - start
            const { settingsLoaded, productsLoading, knowsIfOpen } = data.current

            const needsProducts = !document.querySelector('.home-main, .resouce-main, .closed')
            const ready =
                (settingsLoaded || knowsIfOpen || waited > SETTINGS_WAIT) &&
                (!needsProducts || !productsLoading) &&
                photosShowing()

            readyChecks = ready ? readyChecks + 1 : 0

            if (readyChecks === 2 || waited > MAX_WAIT) {
                setLoading(false)
                return
            }
            if (waited >= GRACE && !ready) setLoading(true)
            timer = setTimeout(check, 60)
        }
        timer = setTimeout(check, 40)

        return () => clearTimeout(timer)
    }, [pathname])

    return loading
}
