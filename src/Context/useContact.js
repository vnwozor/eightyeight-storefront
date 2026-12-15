import { useContext } from 'react'
import { ShopContext } from './ShopContext'

// used until the admin's own links arrive from the backend
const defaults = {
    email: 'eightyeight.ng@gmail.com',
    whatsapp: '2349156421440',
    instagram: 'https://www.instagram.com/8ighty8ight.ng?igsh=MTlubHh2bDdpbzNmdA==',
    youtube: 'https://www.youtube.com/@8ighty8ight-xyz',
    tiktok: 'https://www.tiktok.com/@8ighty8ight.ng?_r=1&_t=ZS-98Ui1LOLQoO',
    pinterest: 'https://pin.it/5V0MoZ7SL',
}

// contact email and social links, as set in the admin panel (an empty link means "hide it")
export const useContact = () => {
    const { settings } = useContext(ShopContext)
    return settings.contact || defaults
}
