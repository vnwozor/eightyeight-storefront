import { useContext, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './SubscribePopup.css'
import { assets } from '../../Assets/all_products'
import { ShopContext } from '../../Context/ShopContext'
import { useScrollLock } from '../../utils/useScrollLock'
import { SubscribeForm } from './SubscribeForm'

const STORAGE_KEY = 'subscribePopup'
const DAY = 24 * 60 * 60 * 1000

// closed: ask again in 7 days. subscribed: don't ask again for a year.
const hideFor = (days) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ until: Date.now() + days * DAY }))
    } catch { /* private browsing: it will simply show again */ }
}

const isHidden = () => {
    try {
        return (JSON.parse(localStorage.getItem(STORAGE_KEY))?.until || 0) > Date.now()
    } catch {
        return false
    }
}

// never interrupt someone who is paying
const quietPages = ['/cart', '/place-order']

// Appears once over the shop. Text, delay and on/off come from the admin panel.
export const SubscribePopup = ({ pageLoading }) => {

    const { settings, settingsLoaded } = useContext(ShopContext)
    const { pathname } = useLocation()

    const dialogRef = useRef(null)
    const cardRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [subscribed, setSubscribed] = useState(false)

    const popup = settings.popup
    const enabled = settingsLoaded && popup?.enabled === true
    const quiet = quietPages.includes(pathname.toLowerCase())

    useScrollLock(open)

    useEffect(() => {
        if (!enabled || quiet || pageLoading || isHidden()) return

        const timer = setTimeout(() => {
            const dialog = dialogRef.current
            if (dialog && !dialog.open && !isHidden()) {
                dialog.showModal()
                setOpen(true)
                // start on the card, not the X (and don't pop up a phone's keyboard)
                cardRef.current.focus()
            }
        }, popup.delaySeconds * 1000)

        return () => clearTimeout(timer)
    }, [enabled, quiet, pageLoading, popup?.delaySeconds])

    if (!enabled) return null

    const close = () => dialogRef.current?.close()

    // runs for the X, the Esc key and a click outside the card
    const onClose = () => {
        setOpen(false)
        hideFor(subscribed ? 365 : 7)
    }

    return (
        <dialog
            ref={dialogRef}
            className='subscribe'
            aria-labelledby='subscribe-title'
            onClose={onClose}
            onClick={(e) => { if (e.target === dialogRef.current) close() }}
        >
            <div ref={cardRef} className='subscribe-card' tabIndex={-1}>

                <div className='subscribe-emblem' aria-hidden='true'><img src='/logo-88.svg' alt='' /></div>

                <button type='button' onClick={close} className='subscribe-close' aria-label='Close'>
                    <img src={assets.close_icon} alt='' />
                </button>

                <SubscribeForm onDone={() => { setSubscribed(true); hideFor(365) }} />

            </div>
        </dialog>
    )
}
