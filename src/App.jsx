import { useContext, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './Components/Navbar/Navbar'
import { HomePage } from './Pages/HomePage'
import { Footer } from './Components/Footer/Footer'
import './App.css'
import { Categories } from './Pages/Categories'
import { Product } from './Pages/Product'
import { CartPage } from './Pages/CartPage'
import { ToastContainer, toast } from 'react-toastify';
import { PolicyPage} from './Pages/Resources Page/PolicyPage'
import { FaqPage } from './Pages/Resources Page/FaqPage'
import { AboutPage } from './Pages/Resources Page/AboutPage'
import { PlaceOrder } from './Pages/PlaceOrder'
import { OrderPage } from './Pages/OrderPage'
import { Allproducts } from './Pages/Allproducts'
import { SubscribePopup } from './Components/SubscribePopup/SubscribePopup'
import { CategoryPage } from './Components/Section/CategoryPage'
import { Closed } from './Pages/Closed/Closed'
import { NotFound } from './Pages/NotFound'
import { ShopContext } from './Context/ShopContext'
import { assets } from './Assets/all_products'


function App() {

  // a new page always starts from the top
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const { settings, settingsLoaded } = useContext(ShopContext)

  // On a first visit we don't know yet if the shop is turned off. Check before showing it,
  // but never hold people up for more than 4 seconds if the server is slow to wake.
  const [checking, setChecking] = useState(settings.siteOpen === undefined)
  useEffect(() => {
    const timer = setTimeout(() => setChecking(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  if (settings.siteOpen === false) return <Closed/>

  if (checking && !settingsLoaded) {
    return (
      <div className='checking' role='status' aria-label='Loading'>
        <img src={assets.logo} alt='Eighty Eight'/>
      </div>
    )
  }

  return (
    <>
      <div className="app-shell">
        <ToastContainer position='top-right' autoClose={2500} hideProgressBar/>
        <Navbar/>
        <SubscribePopup/>


      


        
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/Product/:productId' element={<Product/>} />
            <Route path='/Cart' element={<CartPage/>} />

            <Route path='/All-Products' element={<Allproducts/>} />


            {/* footer link */}

            <Route path='/Resource/Policy' element={<PolicyPage/>}/>
            <Route path='/Resource/FAQ' element={<FaqPage/>}/>
            <Route path='/Support/AboutUs' element={<AboutPage/>}/>


            <Route path='/Place-Order' element={<PlaceOrder/>} />
            <Route path='/Track-Order' element={<OrderPage/>} />


            {/* /Shirts, /Trousers and any other category made in the admin */}
            <Route path='/:categoryPath' element={<CategoryPage/>} />
            <Route path='*' element={<NotFound/>} />
          </Routes>

  

      </div>
        
    </>
  )
}

export default App
