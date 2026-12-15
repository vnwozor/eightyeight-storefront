import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export const ShopContext = createContext()

const ShopContextProvider = ({children}) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [products, setProducts] = useState([])
    const [productsLoading, setProductsLoading] = useState(true)
    const [cartItem, setCartItem] = useState(() => {
        try {
            const savedCart = JSON.parse(localStorage.getItem('cartItem'))
            return Array.isArray(savedCart) ? savedCart : []
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('cartItem', JSON.stringify(cartItem))
    }, [cartItem])


    const [orders, setOrders] = useState([])   // holds placed orders (for Track-Order page)
    // site settings controlled from the admin: delivery fees, wallpapers, popup, contact links.
    // The last known ones are kept on the device so the home page shows the right photos instantly.
    const [settings, setSettings] = useState(() => {
        const defaults = { abujaFee: 5000, outsideAbujaFee: 10000 }
        try {
            return { ...defaults, ...JSON.parse(localStorage.getItem('siteSettings')) }
        } catch {
            return defaults
        }
    })
    const [settingsLoaded, setSettingsLoaded] = useState(false)

    const navigate = useNavigate('')

    // fetch all products from the backend
    const getProductsData = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/product/list')
            if (response.data.success) {
                setProducts(response.data.products)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Could not load products')
        } finally {
            setProductsLoading(false)
        }
    }

    // fetch current delivery fee settings from the backend
    const getSettingsData = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/settings/get')
            if (response.data.success) {
                setSettings(response.data.settings)
                localStorage.setItem('siteSettings', JSON.stringify(response.data.settings))
            }
        } catch (error) {
            console.log(error)
        } finally {
            setSettingsLoaded(true)
        }
    }

    useEffect(() => {
        getProductsData()
        getSettingsData()
    }, [])

    const addToCart = (id,size,quantity) => {

        if(!size) {
            toast.error('Select Product Size')
            return;
        }
        let cartData = structuredClone(cartItem)

        const existingItem = cartData.find((item) => item.id === id && item.size === size)

        if (existingItem) {
            existingItem.quantity += quantity
        } else {
            cartData.push({id, size, quantity:quantity})
        }

        setCartItem(cartData)
        toast.success('Added To Cart')
    }


    const removeFromCart  = (id,size) => {

        const cartData = cartItem.filter ((item) => !(item.id === id && item.size === size))

        setCartItem(cartData)

        toast.info('Removed from cart')
    }


    const getCartCount = () => {
        if (cartItem.length === 0) {
            return null
        } else {  
            return cartItem.length ;  
        }   
    }

    const updateQuantity = (id, size, quantity) => {
        let cartData = structuredClone(cartItem);

        const existingItem = cartData.find(
            (item) => item.id === id && item.size === size
        );

        if (existingItem) {
            existingItem.quantity = quantity;
        }

        setCartItem(cartData);
    };

    const getTotalCart = (state, abroad = false) => {

        const subtotal = cartItem.reduce((sum, item) => {
            const product = products.find((p) => p._id === item.id);
        
        return product ? sum + product.price * item.quantity : sum;
        }, 0);

        let deliveryFee = 0
        if (subtotal > 0 && abroad) {
            deliveryFee = settings.internationalFee
        } else if (subtotal > 0 && state) {
            const isAbuja = state.trim().toLowerCase() === 'abuja (fct)'
            deliveryFee = isAbuja ? settings.abujaFee : settings.outsideAbujaFee
        }

        return { subtotal, deliveryFee, total: subtotal + deliveryFee };
    };


    const placeOrder = async (deliveryInfo) => {

        if (cartItem.length === 0) {
            toast.error('Your cart is empty')
            return;
        }

        const orderedItems = cartItem.map((cartEntry) => {
            const product = products.find((p) => p._id === cartEntry.id);
            return {
                productId: cartEntry.id,
                size: cartEntry.size,
                quantity: cartEntry.quantity,
                name: product?.name,
                price: product?.price,
                image: product?.images?.[0],
            };
        });

        // combine your form's fields into what the backend expects
        const customerName = `${deliveryInfo.firstName} ${deliveryInfo.lastName}`
        const address = [deliveryInfo.street, deliveryInfo.state, deliveryInfo.postcode, deliveryInfo.country].filter(Boolean).join(', ')

        try {
            // prices, delivery fee and total are worked out on the server — never sent from here
            const response = await axios.post(backendUrl + '/api/order/place', {
                items: orderedItems,
                customerName,
                email: deliveryInfo.email,
                phone: deliveryInfo.phone,
                address,
                city: deliveryInfo.city,
                state: deliveryInfo.state,
                country: deliveryInfo.country,
                note: deliveryInfo.estimatedDelivery
            })

            if (response.data.success) {
                // the backend recalculates prices from the database — always charge its total
                const { subtotal, deliveryFee, total } = response.data

                const newOrder = {
                    orderId: response.data.orderId,
                    items: orderedItems,
                    deliveryInfo,
                    subtotal,
                    deliveryFee,
                    total,
                    date: new Date().toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'long', year: 'numeric'
                    }),
                    status: 'pending',
                };

                setOrders((prevOrders) => [newOrder, ...prevOrders]);

                setCartItem([]); // clear cart after order is placed

                // open Korapay payment popup for this order
                let paymentHandled = false;

                window.Korapay.initialize({
                    key: import.meta.env.VITE_KORAPAY_PUBLIC_KEY,
                    reference: response.data.orderId,
                    amount: total,
                    currency: "NGN",
                    notification_url: "https://eightyeight-backend.onrender.com/api/order/korapay-webhook",
                    customer: {
                        name: customerName,
                        email: deliveryInfo.email,
                    },
                    onClose: () => {
                        toast.info('Payment cancelled. Your order was not confirmed.')
                    },
                    onSuccess: () => {
                        if (paymentHandled) return;
                        paymentHandled = true;

                        // only now do we remember this order on this device (avoiding duplicates)
                        const savedIds = JSON.parse(localStorage.getItem('myOrderIds') || '[]');
                        if (!savedIds.includes(response.data.orderId)) {
                            localStorage.setItem('myOrderIds', JSON.stringify([response.data.orderId, ...savedIds]));
                        }

                        toast.success('Payment successful!')
                        navigate('/Track-Order');
                    },
                    onFailed: () => {
                        if (paymentHandled) return;
                        paymentHandled = true;
                        toast.error('Payment failed. Please try placing your order again.')
                    }
                });
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            if (error.response?.status === 503) getSettingsData()   // the shop was just turned off
            toast.error(error.response?.data?.message || 'Could not place order, please try again')
        }
    };


    const value = {
        products,productsLoading,cartItem,
        setCartItem,
        addToCart,
        removeFromCart,
        getCartCount,
        updateQuantity,
        getTotalCart,
        settings,
        settingsLoaded,
        backendUrl,
        orders,        
        placeOrder,     
        navigate
    }

    


    return (
      <ShopContext.Provider value={value}>
          {children}
      </ShopContext.Provider>
      
    )
}

export default ShopContextProvider