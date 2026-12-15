import { useState } from 'react'
import './Footer.css'
import { assets } from '../../Assets/all_products'
import { Link } from 'react-router-dom'
import { useContact } from '../../Context/useContact'

const FooterLink = ({ to, children }) => (
    <Link to={to} className='footer-link'>
        {children}
        <div className='link-line' />
    </Link>
)

// a list of links that folds away under its title on small screens
const FooterGroup = ({ title, children }) => {

    const [open, setOpen] = useState(false)

    return (
        <div className='footer-title-div'>

            <button type='button' className='title-div' onClick={() => setOpen(!open)} aria-expanded={open}>
                <h3 className='footer-title'>{title}</h3>
                <span className={`footer-arrow ${open ? 'open' : ''}`} aria-hidden='true'>{'>'}</span>
            </button>

            <div className={`link-div ${open ? 'open' : ''}`}>
                {children}
            </div>

        </div>
    )
}

export const Footer = () => {

    const contact = useContact()

    const socials = [
        { name: 'Email', link: `mailto:${contact.email}?subject=Hello`, icon: assets.mail_logo },
        { name: 'Instagram', link: contact.instagram, icon: assets.instagram_logo },
        { name: 'WhatsApp', link: contact.whatsapp && `https://wa.me/${contact.whatsapp}`, icon: assets.whatsapp_logo },
    ].filter((social) => social.link)

    return (
        <footer className='footer-main'>

            <a className='made-btn' href='https://www.instagram.com/oncode.co?igsh=cHMyb2V3ZXdjbncw&utm_source=qr'>
                Made by <img src={assets.made_logo} alt='' /> Oncode
            </a>

            <div className='footer-div'>

                <div>
                    <h3 className='footer-title'>SOCIALS</h3>

                    <div className='logo-div'>
                        {socials.map((social) => (
                            <a key={social.name} href={social.link} aria-label={social.name}>
                                <img src={social.icon} alt='' />
                            </a>
                        ))}
                    </div>
                </div>

                <div className='footer-right-div'>

                    <FooterGroup title='RESOURCES'>
                        <FooterLink to='/Resource/FAQ'>FAQ</FooterLink>
                        <FooterLink to='/Resource/Policy'>Policy</FooterLink>
                    </FooterGroup>

                    <FooterGroup title='SUPPORT'>
                        <FooterLink to='/Support/AboutUs'>About Us</FooterLink>
                    </FooterGroup>

                </div>

            </div>

        </footer>
    )
}
