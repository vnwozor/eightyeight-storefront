import { Link } from 'react-router-dom'
import '../Components/Section/Shirts.css'
import { Title } from '../Components/Section/Section Title/Title'
import { Footer } from '../Components/Footer/Footer'

export const NotFound = () => {
    return (
        <>
            <div className='shirt-section'>
                <div>
                    <Title title='Page not found'/>
                    <div className='category-empty'>
                        <p>This page doesn’t exist, or it was taken down.</p>
                        <Link to='/All-Products' className='btn'>SHOP ALL PRODUCTS</Link>
                    </div>
                </div>
            </div>

            <Footer/>
        </>
    )
}
