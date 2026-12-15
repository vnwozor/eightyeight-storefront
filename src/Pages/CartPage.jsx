import './CartPage.css'
import { photo } from '../utils/photo'
import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { Title } from '../Components/Section/Section Title/Title';
import { assets } from '../Assets/all_products';
import { CartTotal } from '../Components/CartTotal/CartTotal.jsx';
import { Footer } from '../Components/Footer/Footer.jsx';

const backendUrl = import.meta.env.VITE_BACKEND_URL

export const CartPage = () => {


    const { products, cartItem, removeFromCart, updateQuantity, getTotalCart, navigate } = useContext(ShopContext)

    const { subtotal, deliveryFee, total } = getTotalCart()

    const displayData = cartItem.filter( item => item.quantity > 0);

    const formatCurrency = (amount) => {
        return `${amount.toLocaleString()}`
    }

    

    return (
        <>
            <div className='cart-main'>
                
                <div className='cart-title-div'>
                    <Title title={'CART'}/>
                </div>


                <div className='cart-div'>

                    {
                        displayData.length === 0 ? (
                            <div className='cart-empty-msg'>
                                <p>Your cart is empty.</p>
                                <button onClick={() => navigate('/All-Products')} className='btn'>SHOP ALL PRODUCTS</button>
                            </div>
                        ) : (
                            <>
                                <div className='cart-heading-info'>
                                    
                                    <p className='product-p'>Product</p>
                                    <p>Quantity</p>
                                    <p>Remove</p>
                                    
                                </div>
                            

                                {
                                    displayData.map((item, index) => {

                                        const productData = products.find((product) => product._id === item.id)

                                        if (!productData) return null

                                        const priceTimesQuantity = () => {
                                            return productData.price * item.quantity
                                        }

                                        return (
                                            <div className='display-main' key={index}>
                                                <div className='cart-product-div' id={item.id}>

                                                    
                                                    <div className='cart-image-div'>
                                                        <img className='cart-image' src={photo(productData.images[0], 300)} alt={productData.name} />
                                                    </div>
                                                    

                                                    <div className='cart-info'>

                                                        <p className='cart-name'>
                                                            {productData.name}
                                                        </p>

                                                        <div className='cart-price'>
                                                            <div>{item.size}</div>
                                                            <p>
                                                                <img src={assets.naira_icon} className='naira-icon' alt='' />
                                                                {formatCurrency(priceTimesQuantity())}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                </div>

                                                <input onChange={(e) => updateQuantity(item.id,item.size,Number(e.target.value) )} className='field cart-qty-input' type="number" min={1} max={20} value={item.quantity} aria-label='Quantity'/>
                                                <button type='button' onClick={() => removeFromCart(item.id, item.size)} className='remove-btn' aria-label='Remove item'><img src={assets.close_icon} alt='' /></button>
                                            </div>
                                        )
                                    })
                                }

                                <div className='cart-summary'>
                                    <CartTotal/>
                                    <div>
                                        
                                        <button onClick={() => navigate('/Place-Order')} className='btn proceed-btn'>
                                            PROCEED TO CHECKOUT
                                        </button>
                                
                                    </div>
                                </div>
                            </>
                        )
                    }

                </div>


                

            </div>

            <Footer/>
        </>
    )
}