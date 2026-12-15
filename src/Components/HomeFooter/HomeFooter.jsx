import './HomeFooter.css'
import { assets } from '../../Assets/all_products'
import { useContact } from '../../Context/useContact'

export const HomeFooter = () => {

    const contact = useContact()
    const mailto = `mailto:${contact.email}?subject=Hello`

    const socials = [
        { name: 'Instagram', link: contact.instagram, icon: assets.instagramblack_logo },
        { name: 'YouTube', link: contact.youtube, icon: assets.youtubeblack_logo },
        { name: 'TikTok', link: contact.tiktok, icon: assets.tiktok_logo },
        { name: 'Pinterest', link: contact.pinterest, icon: assets.pinterest_logo },
    ].filter((social) => social.link)

    return (
        <div className='homefooter-main'>
            <div className='homefooter-div'>
                <a href={mailto} >
                    <p>CONTACT US</p>
                </a>

                <a href={mailto} className='homefooter-mail'>
                    {contact.email}
                </a>
            </div>

            <div className='homefooter-img-div'>
                {socials.map((social) => (
                    <a key={social.name} href={social.link} aria-label={social.name}>
                        <img src={social.icon} className='homefooter-png' alt='' />
                    </a>
                ))}
            </div>

        </div>
    )
}
