import React from 'react'

const question = () => {
  return (
    <div className="container mx-auto px-5 pt-16 sm:pt-20 md:pt-24 xl:pt-[120px]">
    <div
      className="
        relative bg-[#E9482B] max-w-[1760px] mx-auto
        rounded-tl-[12px] rounded-bl-[12px] rounded-br-[12px]
        rounded-tr-[80px] sm:rounded-tr-[140px] md:rounded-tr-[300px] lg:rounded-tr-[500px] xl:rounded-tr-[800px]
        md:min-h-[240px] lg:min-h-[276px]
      "
    >
      {/* Text */}
      <div
        className="
          relative z-20
          px-5 pt-8 pb-2 sm:px-8 sm:pt-10
          md:w-[58%] md:py-10 md:pl-8 md:pr-4
          lg:w-[55%] lg:pl-12 lg:py-[55px]
          xl:pl-[65px] xl:pr-5 xl:max-w-[650px] xl:w-auto
        "
      >
        <p className="text-white font-inter font-bold uppercase text-[15px] leading-[22px] sm:text-[17px] sm:leading-6 md:text-[18px] md:leading-[25px] lg:text-[20px] lg:leading-[27px] xl:text-[22px] xl:leading-[29px]">
          If you have any questions, simply get in touch. We're here to help
          and we always reply quickly.
        </p>

        <button className="mt-5 bg-[#1E365C] text-white font-inter text-[13px] font-semibold px-6 py-2 rounded-full hover:bg-[#29466F] transition-colors">
          Contact Us
        </button>
      </div>

      {/* Image: stacked under text on mobile, pinned right and overlapping the top edge from md up */}
      <div
        className="
          relative z-10 w-full h-[220px] sm:h-[260px]
          md:absolute md:right-0 md:bottom-0 md:top-[-32px]
          md:w-[42%] md:h-auto
          lg:top-[-40px] lg:w-[42%]
          xl:top-[-48px] xl:w-[45%]
        "
      >
        <img
          src="/assets/our_style_images/style10.png"
          alt="Traveler with luggage"
          className="absolute inset-0 h-full w-full object-contain object-bottom md:object-right-bottom"
        />
      </div>
    </div>
  </div>

  )
}

export default question