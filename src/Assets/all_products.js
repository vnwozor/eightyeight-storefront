/* products */
import E8_Bag from "./E8-BP-001.svg"
import E8_shirt_1 from "./E8-TS-001.svg"
import E8_shirt_2 from "./E8-TS-002.svg"
import E8_slides from "./E8-SL-001.svg"



/* Product Image Showcase */
import front_view from './front-view-shirt.svg'
import right_view from './right-view-shirt.svg'
import back_view from './back-view-shirt.svg'
import left_view from './left-view-shirt.svg'

/* icons */
import naira_icon from './icons/naira-icon.svg'
import cart_icon from './icons/cart-icon.svg'
import close_icon from './icons/close-icon.svg'
import menu_bar from './icons/menu-bar.svg'
import home_icon from './icons/home-icon.svg'
import search_icon from './icons/search-icon.svg'
import profile_icon from './icons/profile-icon.svg'
import made_logo from './icons/made-logo.svg'

/* logos */
import logo from './icons/logo.webp'
import mail_logo from './icons/mail-logo.svg'
import instagram_logo from './icons/instagram-logo.svg'
import whatsapp_logo from './icons/WhatsApp-Logo.svg'

import instagramblack_logo from './icons/instagramBlack-icon.svg'
import youtubeblack_logo from './icons/youtubeBlack-icon.svg'
import tiktok_logo from './icons/tik-tok-icon.png'
import pinterest_logo from './icons/pinterest-icon.png'

export const assets = {
    naira_icon,
    cart_icon,
    close_icon,
    menu_bar,
    logo,
    mail_logo,
    instagram_logo,
    whatsapp_logo,
    home_icon,
    search_icon ,
    profile_icon,
    front_view,
    right_view,
    back_view,
    left_view,
    made_logo,
    instagramblack_logo,
    youtubeblack_logo,
    tiktok_logo,
    pinterest_logo
    
};

export let products = [
    {
        id:1,
        name:'EIGHTYEIGHT-BAG PACK',
        category:'accessory',
        image: [E8_Bag, right_view, back_view, left_view],
        price: 75000,
        sizes: ["S", "M", "L" , "XL"],
    },{
        id:2,
        name:'EIGHTYEIGHT-EFCC',
        category:'shirt',
        image: [E8_shirt_1],
        price: 75000,
        sizes: ["S", "M", "L" , "XL"],
    },{
        id:3,
        name:'EIGHTYEIGHT-DARK HEAT',
        category:'shirt',
        image: [E8_shirt_2],
        price: 75000,
        sizes: ["S", "M", "L" , "XL"],
    },{
        id:4,
        name:'EIGHTYEIGHT-TECH SLIDES',
        category:'shoe',
        image: [E8_slides],
        price: 40000,
        sizes: ["S", "M", "L" , "XL"],
    },{
        id:4,
        name:'EIGHTYEIGHT-TECH SLIDES',
        category:'shoe',
        image: [E8_slides],
        price: 40000,
        sizes: ["S", "M", "L" , "XL"],
    }
];


