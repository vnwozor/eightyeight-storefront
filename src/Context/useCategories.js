import { useContext } from 'react'
import { ShopContext } from './ShopContext'

// used until the admin's own categories arrive from the backend
const defaults = [
    { key: 'shirt', name: 'Shirts', path: 'Shirts' },
    { key: 'trouser', name: 'Trousers', path: 'Trousers' },
    { key: 'accessory', name: 'Accessories', path: 'Accessories' },
    { key: 'shoe', name: 'Shoes', path: 'Shoes' },
]

// product categories in display order, as set in the admin panel
export const useCategories = () => {
    const { settings } = useContext(ShopContext)
    return settings.categories?.length > 0 ? settings.categories : defaults
}
