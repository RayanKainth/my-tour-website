import React from 'react'

const Privatetour = () => {
  return (
    <>
    <div
        className="relative bg-[linear-gradient(to_bottom,#1E365C_0%,#1E365CF0_100%)]
        [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_88%,rgba(0,0,0,0.93)_90%,rgba(0,0,0,0.74)_92%,rgba(0,0,0,0.5)_94%,rgba(0,0,0,0.26)_96%,rgba(0,0,0,0.07)_98%,transparent_100%)]
        [mask-image:linear-gradient(to_bottom,#000_0%,#000_88%,rgba(0,0,0,0.93)_90%,rgba(0,0,0,0.74)_92%,rgba(0,0,0,0.5)_94%,rgba(0,0,0,0.26)_96%,rgba(0,0,0,0.07)_98%,transparent_100%)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        />

        <div className="container relative z-10 px-4 sm:px-6 xl:px-0 pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 lg:pb-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
            <p className="font-inter font-bold text-white text-4xl sm:text-5xl lg:text-[64px] lg:leading-none w-full md:w-1/2 text-center md:text-left">
            PRIVATE TOURS BY <br /> WANDERING EARL TOURS
            </p>
            <p className="text-white font-inter text-base sm:text-lg lg:text-[20px] lg:leading-8 w-full md:w-1/2">
            Imagine an amazing private tour specifically crafted for your group or organization.
             We’ll take care of every aspect of the trip, and will even provide one of our Expert Tour Leaders. <br />
             All you need to do is enjoy.
            </p>
          </div>

          <img
            src="/assets/our_style_images/style11.png"
            alt="Travelers on a Wandering Earl tour"
            className="mt-8 md:mt-10 w-full h-auto"
          />
        </div>
      </div>
 
      <div className="max-w-[1504px] mx-auto px-4 sm:px-6 xl:px-0 pt-12 sm:pt-20 xl:pt-[150px] flex flex-col xl:flex-row xl:items-stretch gap-10 xl:gap-12">
  <div className="w-full xl:flex-1 xl:max-w-[762px] min-w-0">
    <span className="block text-2xl sm:text-[32px] xl:text-[40px] text-[#E9482B] font-inter font-bold">
      PRIVATE TOURS
    </span>
    <span className="block text-2xl sm:text-[32px] xl:text-[40px] font-inter font-bold">
      PERFECTLY CRAFTED.
    </span>

    <div className="mt-5 sm:mt-8 flex flex-col gap-4 sm:gap-6 xl:gap-[30px]">
      <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
        Whether you’re a group of friends, a photography organization, a textile club, abandoned building enthusiasts, or anything in between, we’ll create a magical private tour for your group
      </p>
      <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
        Unlike tour operators that use the exact same itinerary over and over again, we ensure that every trip is 100% unique. We want to learn about your specific interests, goals, budget and more in order to carefully craft and customize every aspect of the trip in a way that will suit your group perfectly. We choose the ideal route, best lodgings, most rewarding activities, tastiest restaurants, and more, that will all lead to the most extraordinary trip possible.
      </p>
      <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
        Since 2013, we’ve offered our highly-regarded, excellent value trips to dozens of groups in dozens of countries around the world.
      </p>
    </div>
  </div>

  <div className="relative mx-auto w-full max-w-[870px] aspect-[870/557] xl:mx-0 xl:w-[48%] xl:shrink-0 xl:aspect-auto xl:self-stretch overflow-hidden rounded-[20px]">
  <img
    src="/assets/our_style_images/style12.png"
    alt="Traveler portrait"
    className="absolute left-0 top-0 h-[115%] w-full object-cover object-top"
  />
</div>
</div>
      
    </>
  )
}

export default Privatetour;