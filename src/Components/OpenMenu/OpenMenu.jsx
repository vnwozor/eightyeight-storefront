import { useContext, useState } from 'react'
import './OpenMenu.css'
import { assets } from '../../Assets/all_products'
import { Link, NavLink } from 'react-router-dom'
import { RightSide } from './RightSide.jsx'
import { ShopContext } from '../../Context/ShopContext.jsx'
import { useCategories } from '../../Context/useCategories'
import { useScrollLock } from '../../utils/useScrollLock'

export const OpenMenu = ({onMenu, setOnMenu}) => {

    useScrollLock(onMenu)

    const categories = useCategories()


    const {getCartCount} = useContext(ShopContext)


    const [shopCate, setShopCate] = useState(false);




  return (
    <div className='main-div'>
        <div className={`open-menu ${onMenu ? 'menu-open' : '' }`}>
        
            
            <button type='button' onClick={() => setOnMenu(!onMenu)} className='close-btn' aria-label='Close menu'>
                <img src={assets.close_icon} alt='' />
            </button>


            <NavLink  onClick={() => setOnMenu(!onMenu)} to='/' className='open-menu-div'>
                <div className='menu'>
                    <div>
                        HOME
                        <hr className='menu-line' />
                    </div>
                </div>
            </NavLink>

            <div onClick={() => setShopCate(!shopCate)}  className='open-menu-div'>
                <div className='menu'>
                    <div>
                        SHOP
                        <hr className='menu-line' />
                    </div>
                    <div className={`sub-menu ${shopCate ? 'open' : ''}`}>
                        {'>'}
                    </div>
                </div>

                <div className={`category-div ${shopCate ? 'open' : ''}`} style={{ '--count': categories.length }}>
                    {categories.map((category) => (
                        <Link key={category.key} onClick={() => setOnMenu(!onMenu)} to={`/${category.path}`} className='cate'>
                            {category.name}
                            <hr className='cate-line' />
                        </Link>
                    ))}
                </div>

                
                
            </div>

            <NavLink onClick={() => setOnMenu(!onMenu)} to='/All-Products' className='open-menu-div'>
                <div className='menu'>
                    <div>
                        ALL PRODUCTS
                        <hr className='menu-line' />
                    </div>
                </div>
            </NavLink>


            <NavLink onClick={() => setOnMenu(!onMenu)} to='/Cart' className='open-menu-div'>
                <div className='menu'>
                    <div>
                        <div className='cartcount-nav'>
                            <p>CART</p>
                            {getCartCount() > 0 && (
                                <div className='cartnavcount'>{getCartCount()}</div>
                            )}
                        </div>
                        <hr className='menu-line' />
                    </div>
                </div>
            </NavLink>

            <NavLink onClick={() => setOnMenu(!onMenu)} to='/Track-Order' className='open-menu-div'>
                <div className='menu'>
                    <div>
                        TRACK ORDER
                        <hr className='menu-line' />
                    </div>
                </div>
            </NavLink>

            {/* <div className='open-menu-div'>
                <div className='menu'>
                    <div>
                        PROFILE
                        <hr className='menu-line' />
                    </div>
                </div>
            </div> */}

        
            

        </div>

        

        <RightSide onMenu={onMenu} setOnMenu={setOnMenu} />

        

    </div>
  )
}
