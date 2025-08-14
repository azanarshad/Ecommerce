import React from 'react'
import Title from '../Components/Title'
import { assets } from "../../public/assets/frontend_assets/assets";
import Newsletterbox from '../Components/Newsletterbox'


const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
         <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className="flex flex-col gap-4 justify-center md:w-2/4 text-gray-600">
          <p className=''>
            We are a team of passionate individuals committed to delivering the best e-commerce experience. We specialize in a wide range of products, from electronics to fashion, ensuring that our customers find exactly what they need. As a leading e-commerce platform, we strive to connect buyers and sellers in a seamless and efficient manner.
          </p>
          <p>
            Our mission is to provide high-quality products at competitive prices, while ensuring excellent customer service. We believe in the power of technology to transform the shopping experience, making it more convenient and accessible for everyone. Our platform is designed to be user-friendly, secure, and reliable, allowing customers to shop with confidence.
          </p>
          <b className='text-gray-800'>Our Vision</b>
          <p>
            To be the most customer-centric e-commerce platform, where customers can find and discover anything they might want to buy online.It is our vision to create a marketplace that not only meets the needs of our customers but also exceeds their expectations. We aim to innovate continuously, adapting to the ever-changing landscape of e-commerce and ensuring that we remain at the forefront of the industry.
          </p>
        </div>
      </div>

      <div className="text-xl py-4 ">
         <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-18 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>
            We ensure that all products listed on our platform meet high-quality standards. Our team conducts thorough checks to guarantee that customers receive only the best.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-18 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className='text-gray-600'>
            Our platform is designed to be user-friendly and easy to navigate. Customers can browse products, add them to their cart, and proceed to checkout in just a few clicks.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-18 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Service:</b>
          <p className='text-gray-600'>
            Our customer support team is always ready to assist you with any inquiries or issues you may have. We value your feedback and strive to improve our services continuously.
          </p>
        </div>
      </div>
      
      <Newsletterbox/>

    </div>
  )
}

export default About