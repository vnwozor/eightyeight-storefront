// Asks Cloudinary for a photo at the size it is shown, in the lightest format the browser
// supports. Originals can be several MB; these are usually under 100 KB.
// Built-in wallpapers have a small copy for phones; any other address is returned unchanged.
export const photo = (url, width) =>
    (url || '').replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/, `$1f_auto,q_auto,c_limit,w_${width}/`)

// wallpapers fill the screen, so phones get a smaller file than computers
export const wallpaper = (url) => {
    const small = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) <= 1100
    if (url.startsWith('/wallpapers/')) return small ? url.replace('/wallpapers/', '/wallpapers/small/').replace('.jpg', '.webp') : url
    return photo(url, small ? 1000 : 2000)
}
