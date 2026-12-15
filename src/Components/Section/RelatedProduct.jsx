import { useState, useEffect, useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import './RelatedProduct.css'
import { Title } from './Section Title/Title.jsx'
import { ProductItem } from './ProductItem.jsx'
import { Link } from 'react-router-dom'
import { useCategories } from '../../Context/useCategories'

export const RelatedProduct = ({ category, currentProductId }) => {

    const {products} = useContext(ShopContext);

    const [related, setRelated] = useState([]);

    const categoryPage = useCategories().find((c) => c.key === category)

    useEffect(() => {
        if (products.length > 0 && category) {
            const filtered = products
                .filter((item) => item.category === category && item._id !== currentProductId)
                .slice(0, 4)
            setRelated(filtered)
        }
    }, [products, category, currentProductId])

    // nothing else in this category — skip the section instead of showing an empty one
    if (related.length === 0) return null

    return (
        <div className='shirt-section related-section'>

            <div>

                <Title title={'RELATED PRODUCTS'}/>
                
            

                <div className='product-grid'>
                    {related.map((item) => {
                        return (
                            <ProductItem key={item._id} id={item._id} name={item.name} image={item.images?.[0] || ''} price={item.price} outOfStock={item.outOfStock}/>
                        )
                    })}
                </div>
                
 
                

                <div className='show-div'>

                    <Link className='show-more' to={categoryPage ? `/${categoryPage.path}` : '/All-Products'}>
                        <div>
                            Show More {'>'}
                        </div>
                        
                        <div className='show-more-line' />
                        
                    </Link>
                    
                </div>
                
                
            </div>
            
        </div>
    )
}