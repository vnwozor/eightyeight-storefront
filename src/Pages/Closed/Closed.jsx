import './Closed.css'
import '../../Components/SubscribePopup/SubscribePopup.css'
import { Wallpaper } from '../../Components/Section/Wallpaper/Wallpaper'
import { useScrollLock } from '../../utils/useScrollLock'
import { SubscribeForm } from '../../Components/SubscribePopup/SubscribeForm'

// All anyone sees while the shop is turned off in the admin panel:
// the subscribe card over the darkened wallpapers, with no way past it.
export const Closed = () => {

    useScrollLock(true)

    return (
        <main className='closed'>
            <div className='closed-photos' aria-hidden='true'>
                <Wallpaper/>
            </div>

            <div className='closed-card subscribe-card'>
                <div className='subscribe-emblem'><img src='/logo-88.svg' alt='Eighty Eight' /></div>
                <SubscribeForm/>
            </div>
        </main>
    )
}
