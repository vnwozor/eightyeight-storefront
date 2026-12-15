// Asks Cloudinary for a photo at the size it is shown, in the lightest format the browser
// supports. Originals can be several MB; these are usually under 100 KB.
// Any other address is returned unchanged.
export const photo = (url, width) =>
    (url || '').replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/, `$1f_auto,q_auto,c_limit,w_${width}/`)
