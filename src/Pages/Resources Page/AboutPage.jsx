import { Link } from 'react-router-dom'
import './PolicyPage.css'
import { Footer } from '../../Components/Footer/Footer'
import { useContext } from 'react'
import { useContact } from '../../Context/useContact'
import { ShopContext } from '../../Context/ShopContext'

export const AboutPage = () => {

    const contact = useContact()
    const { settings } = useContext(ShopContext)

    return (
        <>
            <div className='resouce-main'>

                <div className='resouce-div'>

                    <h1>ABOUT US</h1>

                    <div>
                        <p>
                            Eighty Eight is a streetwear label from Abuja, Nigeria, rooted in
                            culture and craft.
                        </p>
                        <p>
                            We make graphic tees, joggers, shorts and jorts for people who would
                            rather stand out than blend in. The artwork is loud, the fits are easy,
                            and every piece is meant to be worn, not saved for later.
                        </p>
                    </div>

                </div>


                <div className='resouce-div'>

                    <h2>WHY 88</h2>

                    <div>
                        <p>
                            It started with an angel number. To us, 88 is a number for luck, so we
                            put it on everything we make and carry it with us.
                        </p>
                    </div>

                </div>


                <div className='resouce-div'>

                    <h2>HOW WE DROP</h2>

                    <div>
                        <p>
                            New pieces come out in drops. When something sells out, it may not come
                            back, so if you see one you like, don’t sit on it.
                        </p>
                        <p>
                            {settings.internationalFee != null ? 'We deliver worldwide.' : 'We deliver across Nigeria.'}{' '}
                            Order here on the site, then follow it all the way to your door on the <Link to='/Track-Order'>Track Order</Link> page.
                        </p>
                    </div>

                </div>


                <div className='resouce-div'>

                    <h2>TALK TO US</h2>

                    <div>
                        <p>
                            Questions about sizing, an order or a collab? Email{' '}
                            <a href={`mailto:${contact.email}?subject=Hello`}>{contact.email}</a>
                            {contact.instagram && <> or message us on <a href={contact.instagram}>Instagram</a></>}.
                        </p>
                    </div>

                </div>

            </div>

            <Footer/>
        </>
    )
}
