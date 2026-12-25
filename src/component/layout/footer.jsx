import React from 'react'

const Footer = () => {
  return (
    <div
      className="w-full bg-[url('/assets/images/jessica_bg.png')]
      bg-cover bg-center bg-no-repeat relative"
    >
      <div className="container mx-auto flex flex-col justify-between gap-10 px-4 sm:px-6 pt-10 md:pt-[60px] 2xl:pt-[80px] pb-6">

        {/* Stacked below 1280px, side by side from 1280px */}
        <div className="flex flex-col xl:flex-row gap-[50px] xl:gap-[70px] 2xl:gap-[100px]">

          {/* Brand + text */}
          <div className="max-w-[425px] w-full flex flex-col gap-5 2xl:gap-[30px]">
            <img
              src="/assets/images/logo.png"
              alt="logo"
              className="max-w-[130px] w-[150px] 2xl:max-w-[225px] w-full"
            />
            <p className="text-white text-[14px] font-inter">
              Thank you for such a well thought out and memorable trip.
              The sights and people of Morocco are wonderful.
              I appreciated you feeding my nerdy self with information on the geography,
              animals and plants of Morocco.
            </p>
          </div>

          {/* Links: 1 col (<400px), 2 cols (400-767px), 4 cols (768px+) */}
          <div className="w-full xl:flex-1 grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4 gap-8">
            {/* OUR PAGES */}
            <div className="max-w-[296px]">
              <div className="font-inter text-[16px] 2xl:text-[20px] text-white font-bold">
                <p>OUR PAGES</p>
                <div className="text-[14px] font-inter flex flex-col gap-3 2xl:gap-[20px] pt-5 2xl:pt-[40px] font-normal 2xl:font-bold">
                  <p>Tours</p>
                  <p>About Us</p>
                  <p>Our Style</p>
                </div>
              </div>
            </div>

            {/* TOUR PAGES */}
            <div className="max-w-[296px]">
              <div className="font-inter text-[16px] 2xl:text-[20px] text-white font-bold">
                <p>TOUR PAGES</p>
                <div className="text-[14px] font-inter flex flex-col gap-3 2xl:gap-[20px] pt-5 2xl:pt-[40px] font-normal 2xl:font-bold">
                  <p>Private Tours</p>
                  <p>Past Tours</p>
                </div>
              </div>
            </div>

            {/* CONTACT US */}
            <div className="max-w-[296px]">
              <div className="font-inter text-[16px] 2xl:text-[20px] text-white font-bold">
                <p>CONTACT US</p>
                <div className="text-[14px] font-inter flex flex-col gap-3 2xl:gap-[20px] pt-5 2xl:pt-[40px] font-normal 2xl:font-bold">
                  <p>Contact Us</p>
                </div>
              </div>
            </div>

            {/* COMPANY */}
            <div className="max-w-[296px]">
              <div className="font-inter text-[16px] 2xl:text-[20px] text-white font-bold">
                <p>COMPANY</p>
                <div className="text-[14px] font-inter flex flex-col gap-3 2xl:gap-[20px] pt-5 2xl:pt-[40px] font-normal 2xl:font-bold">
                  <p>Privacy Policy</p>
                  <p>Terms of Service</p>
                  <p>Refund / Cancellation Policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/30 pt-4">
          <p className="text-[#404040] text-[13px] min-[400px]:text-[14px] 2xl:text-[16px] font-inter text-center">
            ©2024 Wandering Earl, LLC. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Footer