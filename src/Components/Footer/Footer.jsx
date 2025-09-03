import { Container, useMediaQuery } from '@mui/material';
import React from 'react';
import Logo_light from '../../assets/Logo_light.png';
import Instagram from '../../assets/icons/social_icons/Instagram.png';
import Twitter from '../../assets/icons/social_icons/Twitter.png';
import Linkedin from '../../assets/icons/social_icons/Linkedin.png';
import Portfolio from '../../assets/icons/social_icons/portfolio.png';
import Github from '../../assets/icons/social_icons/github.png';

import { LocationOn, Mail, Phone } from "@mui/icons-material";

// This Class for Sub_Component_Link
class Link {
    constructor(name, href) {
        this.name = name;
        this.href = href;
    }
}


const Footer = () => {
    // Media Query
    const isLargeScreen = useMediaQuery('(min-width:1024px)')

    return (
        <footer id='footer' className='text-white' style={{ backgroundColor: '#123F1E' }}>
            <Container sx={{ py: isLargeScreen ? 6.8 : 5 }}>
                <div className='grid md:grid-cols-4 lg:grid-cols-5 sm:grid-cols-4 grid-cols-2 sm:gap-x-2 lg:gap-x-0 gap-x-1.5 sm:gap-y-9 lg:gap-y-0 gap-y-7 '>

                    {/* About Grocery */}
                    <div className='col sm:col-span-2  lg:col-span-2 xl:space-y-6 space-y-4'>
                        {/* Brand_Logo */}
                        <img className='xl:h-7 sm:h-6 h-5' src={Logo_light} alt="grocery" />

                        {/* Description */}
                        <p className='sm:text-sm w-11/12 sm:w-10/12 text-xs tracking-wide'>
                            We provide fresh, top-notch meat, vegetables, and more. Enjoy quick delivery and savor the finest ingredients for a delicious dining experience.
                        </p>

                        {/* Social Media Links */}

                        <div className='flex md:space-x-3.5 space-x-3'>

                            
                             {/* Linkedin */}
                             <a href="https://www.linkedin.com/in/rohan-nagpure-001535201/">
                                <img className='sm:max-h-none max-h-5' src={Linkedin} alt="Linkedin" />
                            </a>

                           
                             {/* Github */}
                             <a href="https://github.com/rohannagpure99">
                                <img className='sm:max-h-none max-h-5' src={Github} alt="Github" />
                            </a>

  {/* Portfolio*/}
  <a href="https://vercel.com/rohan-s-projects-ecb54b30">
                                <img className='sm:max-h-none max-h-5' src={Portfolio} alt="Portfolio" />
                            </a>

                            {/* Instagram */}
                            <a href="#">
                                <img className='sm:max-h-none max-h-5' src={Instagram} alt="Instagram " />
                            </a>

                            {/* Twitter */}
                            <a href="#">
                                <img className='sm:max-h-none max-h-5' src={Twitter} alt="Twitter" />
                            </a>

                           
                        </div>
                    </div>

                    <>
                        {/* About */}
                        <Links
                            title={'About Us'}
                            linksArray={[new Link('About Us'),
                            new Link('Why Us'), new Link('Security'), new Link('Testimonials')]} />

                        {/* Help*/}
                        <Links
                            title={'Help'}
                            linksArray={[new Link('Account'),
                            new Link('Support Center'), new Link('Privacy Policy'), new Link('Terms & Conditions')]} /></>

                    {/* Contact us */}
                    <div className='lg:col-auto md:col sm:col-span-3 col xl:space-y-3.5 space-y-2'>
                        <h3 className='xl:text-xl sm:text-lg text-base font-semibold tracking-wider'>Contact Us</h3>
                        <div className='sm:space-y-2 space-y-1.5 xl:text-base text-sm'>
                            {/* Phone (fake) */}
                            <a className='block text-sm sm:text-base hover:underline' href="tel:+91 (843) 448-3189">
                                <Phone fontSize='inherit' /> +91 (788) 748-2148
                            </a>

                            {/* Email */}
                            <a className='block text-sm sm:text-base hover:underline' href="mailto:rohannagpure88@gmail.com">
                                <Mail fontSize='inherit' /> rohannagpure88@gmail.com
                            </a>

                            {/* Address (fake)*/}
                            <address>
                                <LocationOn fontSize='inherit' />Chandrakiran Nagar, Piplafata, Nagpur, Maharashtra, India 440037             </address>
                        </div>
                    </div>
                </div>
            </Container>

            {/* Copyrights and Credit */}
            <div>
                <hr className='border-gray-600' />
                <div className='text-center flex items-center h-12'>
                    <span className='text-xs  w-full block text-gray-300 tracking-wider'>© 2025 Developed By <a className='hover:underline' href="https://www.linkedin.com/in/keshavjha005/" target="_blank" rel="noopener noreferrer">Rohan Nagpure </a></span>
                </div>
            </div>
        </footer>
    );
};

// This Sub_Component for footer links
const Links = ({ title, linksArray }) => (
    < div className='col xl:space-y-3.5 space-y-2'>
        {/* Title */}
        <h3 className='xl:text-xl sm:text-lg text-base font-semibold tracking-wider'>{title}</h3>

        {/* Links */}
        <div className='sm:space-y-2 space-y-1.5'>
            {
                linksArray.map((link, i) => (
                    <a key={i}
                        className='block xl:text-base text-sm hover:underline'
                        href={link.href || '#'}>
                        {link.name}
                    </a>
                ))
            }
        </div>
    </div >
)


export default Footer;