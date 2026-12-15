import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { Title } from '../Components/Section/Section Title/Title'
import { CartTotal } from '../Components/CartTotal/CartTotal'
import { ShopContext } from '../Context/ShopContext'
import { toast } from 'react-toastify'
import { nigeriaLocations } from '../Data/NigeriaLoctions.js'
import { countries } from '../Data/countries.js'
import { Footer } from '../Components/Footer/Footer.jsx'

export const PlaceOrder = () => {

    const { placeOrder, settings } = useContext(ShopContext)

    // other countries open up once the admin sets an "Outside Nigeria" delivery fee
    const shipsAbroad = settings.internationalFee != null

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        country: 'Nigeria',
        postcode: '',
        phone: ''
    })

    const abroad = shipsAbroad && formData.country !== 'Nigeria'

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // when state changes, reset city since the options depend on it
    const handleStateChange = (e) => {
        const newState = e.target.value
        setFormData((prev) => ({ ...prev, state: newState, city: '' }))
    }

    // Nigeria uses lists for state and city, other countries type them in
    const handleCountryChange = (e) => {
        const country = e.target.value
        setFormData((prev) => ({ ...prev, country, state: '', city: '', postcode: '' }))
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

        const { firstName, lastName, email, street, city, state, phone } = formData

        if (!firstName || !lastName || !email || !street || !city || (!abroad && !state) || !phone) {
            toast.error('Please fill in all delivery details')
            return;
        }

        setIsSubmitting(true)
        await placeOrder({ ...formData, country: abroad ? formData.country : 'Nigeria', estimatedDelivery: abroad ? 'Date confirmed by email' : getEstimatedDeliveryDate() })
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

                            {abroad ? (
                                <>
                                    <input type="text" name="state" autoComplete="address-level1" aria-label="State or region, if your country has one" value={formData.state} onChange={handleChange} placeholder='State / Region' className='field placeorder-input-small' />

                                    <input type="text" name="city" autoComplete="address-level2" aria-label="City" value={formData.city} onChange={handleChange} placeholder='City' className='field placeorder-input-small' />
                                </>
                            ) : (
                                <>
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
                                </>
                            )}
                        </div>

                        <div className='placeorder-input-div'>
                            {shipsAbroad ? (
                                <select name="country" autoComplete="country-name" aria-label="Country" value={formData.country} onChange={handleCountryChange} className='field placeorder-input-small'>
                                    {countries.map((country) => (
                                        <option key={country} value={country}>{country}</option>
                                    ))}
                                </select>
                            ) : (
                                <input type="text" name="country" aria-label="Country" value='Nigeria' className='field placeorder-input-small' readOnly />
                            )}

                            <input type="tel" name="phone" autoComplete="tel" aria-label="Phone number" value={formData.phone} onChange={handleChange} placeholder={abroad ? 'Phone, e.g. +44…' : 'Phone Number'} className='field placeorder-input-small' />
                        </div>

                        {abroad && (
                            <input type="text" name="postcode" autoComplete="postal-code" aria-label="Postcode or ZIP code" value={formData.postcode} onChange={handleChange} placeholder='Postcode / ZIP code' className='field' />
                        )}
                    </div>

                    <p className='estimated-delivery'>
                        {abroad ? 'We’ll email you a delivery date once your order ships. Your country may charge import duties.' : `Estimated Delivery: ${getEstimatedDeliveryDate()}`}
                    </p>

                </div>



                <div>

                    <CartTotal state={formData.state} abroad={abroad} />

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