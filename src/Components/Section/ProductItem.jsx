import React from 'react'
import './ProductItem.css'
import { photo } from '../../utils/photo'
import { assets } from '../../Assets/all_products.js'
import { Link } from 'react-router-dom'



export const ProductItem = ({id,image,name,price,outOfStock}) => {

    const formatCurrency = (amount) => {
        return `${amount.toLocaleString()}`
    }

    return (
        <Link to={`/Product/${id}`} className='product-div'>
        

        
            <div className='img-div'>
                <img src={photo(image, 800)} alt={name} loading='lazy' />
            </div>

            <div>
                <p className='product-name'>
                    {name}
                </p>

                { outOfStock 
                ? <div className='sold-stamp-div'>
                    <p className='sold-stamp'>sold out</p>
                </div> 
                : <p className='product-price'>
                    
                    <img src={assets.naira_icon} className='naira-icon' alt='' />
                    {formatCurrency(price)}
                </p>
                }
            </div>
            
        </Link>
    )
}