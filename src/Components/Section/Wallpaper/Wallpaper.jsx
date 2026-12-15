import { useContext, useEffect, useState } from 'react'
import './Wallpaper.css'
import { ShopContext } from '../../../Context/ShopContext'
import { wallpaper } from '../../../utils/photo'

// used only if the backend can't be reached
const fallbackWallpapers = Array.from({ length: 12 }, (_, i) => `/wallpapers/${String(i + 1).padStart(2, '0')}.jpg`)

// On a wide screen only a strip of each portrait photo shows. These ones need a higher
// strip than usual so the faces aren't cut off (0% = the very top of the photo).
const wideCrops = { '02': '6%', '03': '0%', '04': '8%', '07': '0%', '10': '2%', '12': '8%' }

const cropStyle = (src) => {
    const crop = wideCrops[src.match(/^\/wallpapers\/(?:small\/)?(\d+)\./)?.[1]]
    return crop ? { '--wide-crop': crop } : undefined
}

const preload = (src) => new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(true)
    img.onerror = () => resolve(false)
    img.src = src
})

export const Wallpaper = () => {

    const { settings, settingsLoaded } = useContext(ShopContext)

    // photos and timing come from the admin panel. On a first visit wait briefly for them,
    // so a photo the admin has removed never flashes up.
    const [waitedEnough, setWaitedEnough] = useState(false)
    useEffect(() => {
        const timer = setTimeout(() => setWaitedEnough(true), 2500)
        return () => clearTimeout(timer)
    }, [])

    const chosen = settings.wallpapers?.length > 0 ? settings.wallpapers : null
    const list = chosen || (settingsLoaded || waitedEnough ? fallbackWallpapers : [])
    const listKey = list.join('|')
    const seconds = settings.wallpaperSeconds || 2

    // the photo on screen, and the one it is fading over
    const [slide, setSlide] = useState({ current: '', previous: '' })

    useEffect(() => {
        const photos = listKey ? listKey.split('|').map(wallpaper) : []
        if (photos.length === 0) return

        let stopped = false
        let timer
        const wait = (ms) => new Promise((resolve) => { timer = setTimeout(resolve, ms) })

        const play = async () => {
            let index = 0
            let failed = 0
            while (!stopped && failed < photos.length) {
                const src = photos[index % photos.length]
                // the next photo is fully loaded before it appears, so a swap never flashes blank
                if (await preload(src)) {
                    failed = 0
                    if (stopped) return
                    setSlide((prev) => prev.current === src ? prev : { current: src, previous: prev.current })
                    if (photos.length === 1) return
                    preload(photos[(index + 1) % photos.length])
                    await wait(seconds * 1000)
                } else {
                    failed++
                }
                index++
            }
        }
        play()

        return () => {
            stopped = true
            clearTimeout(timer)
        }
    }, [listKey, seconds])

    // The frame has a fixed size and every photo is cropped to fill it,
    // so the page height never changes between photos (that was the "shaking").
    return (
        <div className='wallpaper-frame'>
            {slide.previous && <img src={slide.previous} className='wallpaper' style={cropStyle(slide.previous)} alt='' />}
            {slide.current && <img key={slide.current} src={slide.current} className='wallpaper wallpaper-current' style={cropStyle(slide.current)} alt='Eighty Eight lookbook' />}
        </div>
    )
}
