import { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import { ProductItem } from './ProductItem.jsx'
import './Shirts.css'

// The product grid for one category. Shows grey placeholder tiles while products load,
// and `empty` (nothing by default) when the category has no products.
export const CategoryProducts = ({ category, title, children, empty = null }) => {

    const { products, productsLoading } = useContext(ShopContext)

    const items = products.filter((item) => item.category === category)

    if (!productsLoading && items.length === 0) return empty

    return (
        <div className='shirt-section'>

            <div>

                {title}

                <div className='item-grid'>
                    {productsLoading
                        ? Array.from({ length: 4 }, (_, index) => (
                            <div key={index} aria-hidden='true'>
                                <div className='img-div skeleton' />
                                <div className='skeleton skeleton-text' />
                            </div>
                        ))
                        : items.map((item) => (
                            <ProductItem key={item._id} id={item._id} name={item.name} image={item.images?.[0] || ''} price={item.price} outOfStock={item.outOfStock}/>
                        ))
                    }
                </div>

                {children}

            </div>

        </div>
    )
}
