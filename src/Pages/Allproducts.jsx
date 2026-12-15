import { Footer } from '../Components/Footer/Footer'
import { CategoryProducts } from '../Components/Section/CategoryProducts'
import { useCategories } from '../Context/useCategories'

export const Allproducts = () => {

    const categories = useCategories()

    return (
        <>
            <div>
                {categories.map((category) => (
                    <CategoryProducts key={category.key} category={category.key}/>
                ))}
            </div>

            <Footer/>
        </>
    )
}
