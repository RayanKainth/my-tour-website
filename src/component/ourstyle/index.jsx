import React from "react";
import { ToursData } from "../view/home/tours";
import TourProps from "../view/home/shared/tourprops";

const Index = () => {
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
              OUR STYLE
            </p>
            <p className="text-white font-inter text-base sm:text-lg lg:text-[20px] lg:leading-8 w-full md:w-1/2">
              Incredible, small-group tours that are anything but typical. Get to the heart of your destination.
              Interact with local people and their communities. Learn about their culture. Visit destinations
              that a regular group tour can’t visit. <br /> 
              Travel with us, as a friend.
            </p>
          </div>

          <img
            src="/assets/our_style_images/style1.png"
            alt="Travelers on a Wandering Earl tour"
            className="mt-8 md:mt-10 w-full h-auto"
          />
        </div>
      </div>

      <div className="max-w-[1504px] mx-auto px-4 sm:px-6 xl:px-0 pt-12 sm:pt-20 xl:pt-[150px] flex flex-col xl:flex-row xl:items-center gap-10 xl:gap-12">
        <div className="w-full xl:flex-1 xl:max-w-[762px] min-w-0">
          <span className="block text-2xl sm:text-[32px] xl:text-[40px] text-[#E9482B] font-inter font-bold">
            UNIQUE TOURS
          </span>
          <span className="block text-2xl sm:text-[32px] xl:text-[40px] font-inter font-bold">
            YOU CAN’T FIND ANYWHERE ELSE.
          </span>

          <div className="mt-5 sm:mt-8 flex flex-col gap-4 sm:gap-6 xl:gap-[30px]">
            <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
              Through Wandering Earl Tours, we want to you to have authentic experiences and meet the people
              who live their everyday lives in the places you’re visiting. We want you to really understand
              the destinations you’ve explored with us, and never feel like you just “passed through.”
            </p>
            <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
              Our tours are built with the help of an extensive network of local contacts and friends
              in each country, contacts with whom we’ve formed wonderful bonds with over many years.
              We work together to ensure that our itineraries are full of genuinely rewarding activities
              away from the tourist crowds instead of a collection of quick photo stops.
            </p>
            <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
              And, most of all, we want you to feel like you took the trip you wanted to take.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[614px] aspect-[614/563] xl:mx-0 xl:w-[42%] xl:shrink-0">
          <img
            src="/assets/our_style_images/style2.png"
            alt="Traveler portrait"
            className="absolute top-0 left-0 z-10 h-full w-[48.37%] object-cover"
          />
          <img
            src="/assets/our_style_images/style3.png"
            alt="Group on tour"
            className="absolute top-0 left-[34.53%] z-20 h-[44.94%] w-[64.66%] object-cover"
          />
          <img
            src="/assets/our_style_images/style4.png"
            alt="Local scene"
            className="absolute top-[44.4%] left-[51.3%] z-30 h-[53.29%] w-[45.93%] object-cover"
          />
        </div>
      </div>

      <div className="max-w-[1504px] mx-auto flex flex-col-reverse xl:flex-row xl:items-center gap-8 xl:gap-12 2xl:gap-20 px-4 sm:px-6 xl:px-0 pt-12 sm:pt-20 xl:pt-[120px]">
        <div className="relative mx-auto w-full max-w-[614px] aspect-[614/531] xl:mx-0 xl:w-[42%] xl:shrink-0">
          <img
            src="/assets/our_style_images/style5.png"
            alt="Landscape on tour"
            className="absolute top-0 left-0 h-[65.73%] w-full object-cover"
          />
          <img
            src="/assets/our_style_images/style6.png"
            alt="Detail from the tour"
            className="absolute top-[58.38%] left-[13.03%] h-[29.19%] w-[46.74%] object-cover"
          />
          <img
            src="/assets/our_style_images/style7.png"
            alt="Traveler outdoors"
            className="absolute top-[26.37%] left-[50.49%] h-[73.63%] w-[48.37%] object-cover"
          />
        </div>

        <div className="w-full xl:flex-1 xl:max-w-[762px] min-w-0">
          <span className="block text-2xl sm:text-[32px] xl:text-[40px] text-[#E9482B] font-inter font-bold">
            TOURS
          </span>
          <span className="block text-2xl sm:text-[32px] xl:text-[40px] font-inter font-bold">
            THAT ARE GOOD FOR EVERYONE.
          </span>

          <div className="mt-5 sm:mt-8 flex flex-col gap-4 sm:gap-6 xl:gap-[30px]">
            <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[22px] xl:leading-9 font-inter">
              Our tours are full of people and places we love. And, like anything else that we love, we want to take care of them.
              We want to make sure the people and places we visit together don’t just survive, but thrive.
            </p>
            <p className="text-sm leading-6 sm:text-base sm:leading-7 xl:text-[20px] xl:leading-9 font-inter">
              That’s why we choose to support local businesses, especially women-owned and minority-owned businesses.
              We believe a rising tide lifts all boats, which is why we avoid mass tourism and big-bus itineraries,
              and instead focus on the people that make up the fabric of their local community.
            </p>
          </div>
        </div>
      </div>

     
<div className="grid grid-cols-1 lg:grid-cols-2 pt-10 sm:pt-16">

<div className="relative flex">
  <img
    src="/assets/our_style_images/style8.png"
    alt=""
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="relative z-10 flex flex-col justify-end px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 font-inter">
    <h2 className="text-2xl sm:text-3xl lg:text-[40px] lg:leading-[48px] font-bold">
      <span className="text-white">NO </span>
      <span className="text-[#E9482B]">COOKIE-CUTTER </span>
      <span className="text-white">TRIPS.</span>
    </h2>

    <div className="mt-4 sm:mt-5 flex flex-col gap-4 sm:gap-6 max-w-[742px]">
      <p className="text-white text-sm leading-6 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8 font-inter">
        We make a point of handcrafting every trip we offer, which is why we can say with pride that
        no two tours we offer are the same. Every time we sit down to make an itinerary for a tour,
        we build it from the ground up. We choose the ideal route, best lodgings, most rewarding activities,
        tastiest restaurants, and more, that will all lead to the most extraordinary trip possible.
      </p>

      <p className="text-white text-sm leading-6 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8 font-inter">
        We also allow for flexibility on the spot, so if we see something fantastic happening
        (ever been to an Indian wedding?) we can stop and join in the fun without worrying
        that we’ll be “off-schedule.”
      </p>

      <p className="text-white text-sm leading-6 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8 font-inter">
        It’s for these reasons that we don’t make contracts with hotels, restaurants, and tourist sites
        like so many other operators. We want to have the freedom to offer the absolute best trip,
        and we want to make sure it’s not just what you expected, but so much more.
      </p>
    </div>
  </div>
</div>

<div className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-0">

  <img
    src="/assets/our_style_images/style9.png"
    alt="Travelers together on tour"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/30"></div>

  <div className="relative z-10 flex h-full flex-col justify-end px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 font-inter">

    <h2 className="text-2xl sm:text-3xl lg:text-[40px] lg:leading-[48px] font-bold pl-[60px]">
      <p className='text-white'>SAFETY</p>
    </h2>

    <div className="mt-4 sm:mt-5 flex flex-col gap-4 sm:gap-6 max-w-[742px] mx-auto">
      <p className="text-white text-sm leading-6 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8 font-inter">
      Safety is not something we take lightly. When you travel with Wandering Earl Tours, you can be confident that the safety of every traveler, every team member and the local populations is our top priority…always.
      </p>
      <p className='text-white text-sm leading-6 sm:text-base sm:leading-7 lg:text-[20px] lg:leading-8 font-inter'>Every tour is led by one of our amazing Expert Tour Leaders who is there to ensure your trip runs smoothly and safely. These leaders are with you throughout your experience and are highly skilled in handling all kinds of situations. They also work side by side with our fantastic team of local contacts who offer a level of expertise that ensures any situation can be handled quickly and properly.</p>
    </div>

  </div>
</div>

</div>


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


    <div className="container max-w-[1480px] pt-[100px] mx-auto max-xl:px-5">
      <p className="text-[120px] font-inter font-bold">Tours</p>
  <div className="grid grid-cols-1 justify-items-center lg:grid-cols-2 xl:grid-cols-3 pt-[50px] lg:pt-[30px] gap-[30px] lg:gap-1">
    {ToursData.map((tour) => (
      <TourProps key={tour.id} tour={tour} />
    ))}
  </div>
</div>

    </>
  )
}

export default Index
