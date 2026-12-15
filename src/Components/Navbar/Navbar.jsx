import React, { useState, useContext, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'
import { assets } from '../../Assets/all_products.js'
import { OpenMenu } from '../OpenMenu/OpenMenu.jsx'
import { ShopContext } from '../../Context/ShopContext.jsx'
import { useCategories } from '../../Context/useCategories'

export const Navbar = () => {


	const {getCartCount} = useContext(ShopContext)
	const categories = useCategories()


  	const [onMenu, setOnMenu] = useState(false)

	


	return (

		<div className='navbar'>

		

			<div>

				<button type='button' onClick={() => setOnMenu(!onMenu)} className='cartcount-di' aria-label='Open menu' aria-expanded={onMenu}>
					<svg className='menu-bar-icon' viewBox='0 0 30 22' aria-hidden='true'><path d='M2 2h26M2 11h26M2 20h26' /></svg>
					{getCartCount() > 0 && (
						<div className='cartccount'>{getCartCount()}</div>
					)}
				</button>
			
				
		
				<OpenMenu onMenu={onMenu} setOnMenu={setOnMenu}/>


				<div className='main-menu'>
					<NavLink to='/' className='menu-nav'>
						<p>HOME</p>
						<hr  className='nav-line' />
					</NavLink>


					<div className='shop-wrapper'>

						<div  className='shop-nav'>
							<p>SHOP</p>
							<hr className='nav-line' />
						</div>
						
						
						<div className='shop-hover'>
							{categories.map((category) => (
								<Link key={category.key} to={`/${category.path}`} className='cate-main'>
									<p>{category.name}</p>
									<hr className='shirt-line' />
								</Link>
							))}
						</div>
					</div>


					<NavLink to='/All-Products' className='menu-nav'>
						<p>ALL PRODUCTS</p>
						<hr className='nav-line' />
					</NavLink>
					
					
					<NavLink  to='/Cart' className='menu-nav'>
						<div className='cartcount-div'>
							<p>CART</p>
							<hr className='nav-line' />

							{getCartCount() > 0 && (
								<div className='cartcount'>{getCartCount()}</div>
							)}
						</div>
					</NavLink>
					
					<NavLink  to='/Track-Order' className='menu-nav'>
						<p>TRACK ORDER</p>
						<hr className='nav-line' />
					</NavLink>
				</div>
			
			</div>
			



			<NavLink to='/' className='logo-link'>
				<img src={assets.logo} className='logo' alt="E8 logo" />
			</NavLink>
			
		
		

			

		</div>
	)
}
