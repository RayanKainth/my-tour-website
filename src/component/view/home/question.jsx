import React from 'react'

const question = () => {
  return (
    <div className="container mx-auto px-5 pt-16 sm:pt-20 md:pt-24 xl:pt-[120px]">
    <div className="bg-[#E9482B] relative flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-0 px-6 pt-12 sm:px-10 lg:p-[60px] xl:p-[70px] 2xl:p-[100px] rounded-[24px] rounded-tr-[100px] sm:rounded-tr-[200px] lg:rounded-tr-[500px] 2xl:rounded-tr-[800px]">
  
      {/* Text */}
      <div className="relative z-10 w-full lg:max-w-[55%] 2xl:max-w-[910px]">
        <p className="text-white font-inter font-bold uppercase text-[18px] leading-[26px] sm:text-[22px] sm:leading-[32px] lg:text-[24px] lg:leading-[34px] xl:text-[32px] xl:leading-[44px] 2xl:text-[40px] 2xl:leading-[56px]">
          If you have any questions, simply get in touch. We're here to help
          and we always reply quickly.
        </p>
  
        <button className="mt-5 bg-[#1E365C] text-white font-inter text-[13px] font-semibold px-6 py-2 rounded-full hover:bg-[#29466F] transition-colors">
          Contact Us
        </button>
      </div>
  
      {/* Image */}
      <div className="w-full lg:max-w-[600px] flex justify-center">
        <img
          src="/assets/our_style_images/man.png"
          alt="Traveler with luggage"
          className="w-full max-w-[260px] sm:max-w-[320px] h-auto lg:absolute lg:bottom-0 lg:right-6 lg:h-[115%] lg:w-auto lg:max-w-[40%] lg:object-contain lg:object-bottom 2xl:bottom-auto 2xl:top-0 2xl:right-24 2xl:h-full 2xl:max-w-[600px] 2xl:scale-[1.5]"
        />
      </div>
  
    </div>
  </div>

  )
}

export default question