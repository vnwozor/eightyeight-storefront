import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { Title } from '../Components/Section/Section Title/Title'
import { CartTotal } from '../Components/CartTotal/CartTotal'
import { ShopContext } from '../Context/ShopContext'
import { toast } from 'react-toastify'
import { nigeriaLocations } from '../Data/NigeriaLoctions.js'
import { Footer } from '../Components/Footer/Footer.jsx'

export const PlaceOrder = () => {

    const { placeOrder } = useContext(ShopContext)

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        country: 'Nigeria',
        phone: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // when state changes, reset city since the options depend on it
    const handleStateChange = (e) => {
        const newState = e.target.value
        setFormData((prev) => ({ ...prev, state: newState, city: '' }))
    }

    const getEstimatedDeliveryDate = () => {
        const date = new Date()
        date.setDate(date.getDate() + 3)
        return date.toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric'
        })
    }

    const [isSubmitting, setIsSubmitting] = useState(false)

    const handlePlaceOrder = async () => {

        if (isSubmitting) return

        const { firstName, lastName, email, street, city, state, country, phone } = formData

        if (!firstName || !lastName || !email || !street || !city || !state || !country || !phone) {
            toast.error('Please fill in all delivery details')
            return;
        }

        setIsSubmitting(true)
        await placeOrder({ ...formData, estimatedDelivery: getEstimatedDeliveryDate() })
        setIsSubmitting(false)
    }


    const availableCities = formData.state ? nigeriaLocations[formData.state] || [] : []

    return (
        <>
            <div className='placeorder-main'>


                <div className='placeorder-div'>

                    <Title title={'DELIVERY INFORMATION'} />

                    <div className='placeorder-h'>

                        <div className='placeorder-input-div'>
                            <input type="text" name="firstName" autoComplete="given-name" aria-label="First name" value={formData.firstName} onChange={handleChange} placeholder='First name' className='field placeorder-input-small' />

                            <input type="text" name="lastName" autoComplete="family-name" aria-label="Last name" value={formData.lastName} onChange={handleChange} placeholder='Last name' className='field placeorder-input-small' />
                        </div>

                        <input type="email" name="email" autoComplete="email" aria-label="Email address" value={formData.email} onChange={handleChange} placeholder='Email Address' className='field' />

                        <input type="text" name="street" autoComplete="street-address" aria-label="Street" value={formData.street} onChange={handleChange} placeholder='Street' className='field' />

                        <div className='placeorder-input-div'>

                            <select name="state" aria-label="State" value={formData.state} onChange={handleStateChange} className='field placeorder-input-small'>
                                <option value="">Select State</option>
                                {Object.keys(nigeriaLocations).map((state) => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>

                            <select name="city" aria-label="City" value={formData.city} onChange={handleChange} className='field placeorder-input-small' disabled={!formData.state}>
                                <option value="">Select City</option>
                                {availableCities.map((city) => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>

                        <div className='placeorder-input-div'>
                            <input type="text" name="country" aria-label="Country" value={formData.country} onChange={handleChange} placeholder='Country' className='field placeorder-input-small' readOnly />

                            <input type="tel" name="phone" autoComplete="tel" aria-label="Phone number" value={formData.phone} onChange={handleChange} placeholder='Phone Number' className='field placeorder-input-small' />
                        </div>
                    </div>

                    <p className='estimated-delivery'>
                        Estimated Delivery: {getEstimatedDeliveryDate()}
                    </p>

                </div>



                <div>

                    <CartTotal state={formData.state} />

                    <div>
                        <button onClick={handlePlaceOrder} className='btn proceed-btn' disabled={isSubmitting}>
                            {isSubmitting ? 'Placing Order...' : 'PLACE ORDER'}
                        </button>
                    </div>

                </div>

            </div>

            <Footer/>
        </>
    )
}