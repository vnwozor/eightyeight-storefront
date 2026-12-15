import React, { useEffect, useState, useContext } from 'react'
import { Link, useParams} from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import './Product.css'
import { photo } from '../utils/photo'
import { assets } from '../Assets/all_products'
import { RelatedProduct } from '../Components/Section/RelatedProduct'
import { Footer } from '../Components/Footer/Footer'

export const Product = () => {

    const { productId } = useParams();
    const { products, productsLoading, addToCart, settings } = useContext(ShopContext);


    const [ productData, setProductData ] = useState(false);
    const [imageIndex, setImageIndex] = useState(0)
    const [size, setSize] = useState('')
    const [touchStartX, setTouchStartX] = useState(null)

    const fetchProductData = () => {
        products.map((item) => {
            if(item._id === productId) {
                setProductData(item)
                setImageIndex(0)
                setSize('')
                setUpdateQuantity(1)
                return null;
            }
        })
    }

    useEffect(() => {
        fetchProductData()
    }, [products, productId])

    const imageCount = productData ? productData.images.length : 0

    // wraps around: next on the last image goes back to the first, and vice versa
    const showPrevImage = () => setImageIndex((i) => (i - 1 + imageCount) % imageCount)
    const showNextImage = () => setImageIndex((i) => (i + 1) % imageCount)

    // keyboard arrows also move the slider
    useEffect(() => {
        if (imageCount < 2) return
        const onKeyDown = (e) => {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return
            if (e.key === 'ArrowLeft') showPrevImage()
            if (e.key === 'ArrowRight') showNextImage()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [imageCount])

    // swipe left / right on touch screens
    const onTouchStart = (e) => setTouchStartX(e.touches[0].clientX)
    const onTouchEnd = (e) => {
        if (touchStartX === null || imageCount < 2) return
        const distance = e.changedTouches[0].clientX - touchStartX
        if (distance > 40) showPrevImage()
        if (distance < -40) showNextImage()
        setTouchStartX(null)
    }

    const productExists = products.some((item) => item._id === productId)

    const formatCurrency = (amount) => {
        return `${amount.toLocaleString()}`
    }



    const [ updateQuantity, setUpdateQuantity ] = useState(1)
    function AddQuantity () {
        setUpdateQuantity(updateQuantity + 1)
    }

    function MinusQuantity () {
        if (updateQuantity > 1) {
            setUpdateQuantity(updateQuantity - 1)
        }
        
    }

    if (productsLoading) {
        return (
            <div className='preview-main' aria-busy='true'>
                <div className='preview-div'>
                    <div className='showcase-div'>
                        <div className='showcase-product skeleton' />
                    </div>
                    <div className='preview-product-div'>
                        <div className='skeleton preview-skeleton-title' />
                        <div className='skeleton preview-skeleton-line' />
                        <div className='skeleton preview-skeleton-button' />
                    </div>
                </div>
            </div>
        )
    }

    if (!productExists) {
        return (
            <>
                <div className='preview-main'>
                    <div className='preview-missing'>
                        <h1 className='shirt-heading'>Product not found</h1>
                        <p>It may have sold out or been taken down.</p>
                        <Link to='/All-Products' className='btn'>SHOP ALL PRODUCTS</Link>
                    </div>
                </div>
                <Footer/>
            </>
        )
    }

    return productData ? (
        <>
            <div className='preview-main'>
                <div className='preview-div'>

                    <div className='showcase-div'>


                        <div className='showcase-product' onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                            <img src={photo(productData.images[imageIndex], 1400)} alt={`${productData.name} - view ${imageIndex + 1}`} />

                            {imageCount > 1 && (
                                <>
                                    <button type='button' onClick={showPrevImage} className='slider-arrow slider-arrow-prev' aria-label='Previous image'>
                                        <svg viewBox='0 0 24 24' aria-hidden='true'><path d='M15 6l-6 6 6 6' /></svg>
                                    </button>

                                    <button type='button' onClick={showNextImage} className='slider-arrow slider-arrow-next' aria-label='Next image'>
                                        <svg viewBox='0 0 24 24' aria-hidden='true'><path d='M9 6l6 6-6 6' /></svg>
                                    </button>

                                    <div className='slider-counter'>
                                        {imageIndex + 1} / {imageCount}
                                    </div>
                                </>
                            )}
                        </div>

                        <div className='showcase-img-div'>

                            {productData.images.map((item,index) => {
                                return (

                                    <button type='button' className={`mag ${index === imageIndex ? 'active' : ''}`} key={index} onClick={() => setImageIndex(index)} aria-label={`Show image ${index + 1}`}>
                                        <img src={photo(item, 300)} alt='' className='showcase-img' />
                                    </button>

                                )
                            })}
                        </div>

                    </div>
                    







                    <div className='preview-product-div'>
                        
                        <h1 className='preview-product-name'>
                            {productData.name}
                        </h1>

                        <p className='preview-product-price'>
                            <img src={assets.naira_icon} className='naira-icon'/>
                            {formatCurrency(productData.price)}
                        </p>

                        <div className='preview-size-div'>

                            <div className='preview-title'>
                                SELECT SIZE
                            </div>

                            <div className='product-size-div'>


                                {
                                    productData.sizes.map((item, index) => {
                                        return (
                                            <button key={index} onClick={() => setSize(item)} className={`product-size ${item === size ? 'active' : ''}`}>
                                                {item}
                                            </button>
                                        )
                                    })
                                }

                                

                            </div>

                        </div>









                        <div className='preview-quantity-div'>

                            <div>

                                <div className='preview-title'>
                                    QUANTITY
                                </div>

                                <div className='quantity-div'>
                                    <button onClick={MinusQuantity} className='plus-minus-btn' aria-label='Decrease quantity'>
                                        −
                                    </button>
                                    <div>
                                        {updateQuantity}
                                    </div>
                                    <button onClick={AddQuantity} className='plus-minus-btn' aria-label='Increase quantity'>
                                        +
                                    </button>
                                </div>
                            </div>
                            





                            <div className='preview-order-div'>
                                <div className='preview-title'>
                                    ORDER {'(NOTE)'} :
                                </div>

                                <div className='preview-order-info'>
                                    {settings.internationalFee != null ? 'Can Be Delivered World Wide' : 'Delivered Across Nigeria'}
                                </div>
                            </div>
                            
                        </div>
                        

                        <div className='preview-description-div'>
                            <div className='preview-title'>
                                DESCRIPTION
                            </div>


                            <p className='preview-description-info'>
                                {productData.description}
                            </p>
                        </div>

                        {productData.outOfStock ? (
                            <button className='btn addcart-btn' disabled>
                                SOLD OUT
                            </button>
                        ) : (
                            <button onClick={() => addToCart(productData._id,size,updateQuantity)} className='btn addcart-btn'>
                                ADD TO CART
                            </button>
                        )}


                    </div> 

                </div>



                <RelatedProduct category={productData.category} currentProductId={productData._id}/>

                
            </div>

            <Footer/>
        </>
        
    ) : <></>
    
}