import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Title } from './Section Title/Title.jsx'
import { Footer } from '../Footer/Footer.jsx'
import { CategoryProducts } from './CategoryProducts.jsx'
import { ShopContext } from '../../Context/ShopContext'
import { useCategories } from '../../Context/useCategories'
import { NotFound } from '../../Pages/NotFound'

// Page for any category: title, every product in it, footer.
// The address (/Shirts, /Hoodies…) comes from the categories set in the admin panel.
export const CategoryPage = () => {

    const { categoryPath } = useParams()
    const { settingsLoaded } = useContext(ShopContext)
    const category = useCategories().find((c) => c.path.toLowerCase() === categoryPath.toLowerCase())

    if (!category) {
        // it may be a new category that hasn't arrived yet
        return settingsLoaded ? <NotFound/> : null
    }

    return (
        <>
            <CategoryProducts
                category={category.key}
                title={<Title title={category.name}/>}
                empty={
                    <div className='shirt-section'>
                        <div>
                            <Title title={category.name}/>
                            <div className='category-empty'>
                                <p>Nothing here yet. The next drop will show up on this page.</p>
                                <Link to='/All-Products' className='btn'>SHOP ALL PRODUCTS</Link>
                            </div>
                        </div>
                    </div>
                }
            >
                <div className='show-div'>

                    <Link to='/All-Products' className='show-more'>
                        <div>
                            Show More {'>'}
                        </div>
                        <div className='show-more-line' />
                    </Link>

                </div>
            </CategoryProducts>

            <Footer/>
        </>
    )
}
