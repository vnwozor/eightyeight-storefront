import './Closed.css'
import '../../Components/SubscribePopup/SubscribePopup.css'
import { Wallpaper } from '../../Components/Section/Wallpaper/Wallpaper'
import { useScrollLock } from '../../utils/useScrollLock'
import { SubscribeForm } from '../../Components/SubscribePopup/SubscribeForm'
import { LogoRain } from '../../Components/SubscribePopup/LogoRain'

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
                <LogoRain/>
                <SubscribeForm/>
            </div>
        </main>
    )
}
