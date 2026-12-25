import React from 'react'
import CardSection from './cardsection'
import Flag from './flag'

const Cards = [
  { id: 1, image:"assets/private_tours/niche1.png", description:"Portrait photography"},
  { id: 2, image:"assets/private_tours/niche2.png", description:"Abondoned buildings"},
  { id: 3, image:"assets/private_tours/niche2.png", description:"Textile/Crafts"},
  { id: 4, image:"assets/private_tours/niche1.png", description:"Photography workshops"},
  { id: 5, image:"assets/private_tours/niche5.png", description:"Wellness/spa"},
  { id: 6, image:"assets/private_tours/niche6.png", description:"Yoga/meditation retreats"},
  { id: 7, image:"assets/private_tours/niche7.png", description:"Advanture/hiking"},
  { id: 8, image:"assets/private_tours/niche7.png", description:"Biking"},
  { id: 9, image:"assets/private_tours/niche9.png", description:"Marathon/running"},
  { id: 10, image:"assets/private_tours/niche10.png", description:"Food/drink"},
  { id: 11, image:"assets/private_tours/niche11.png", description:"History"},
  { id: 12, image:"assets/private_tours/niche12.png", description:"General sightseeing"},
]
const Flags = [
  { id: 1, image:"assets/private_tours/flag1.png", Name:"India"},
  { id: 2, image:"assets/private_tours/flag2.png", Name:"Vietnam"},
  { id: 3, image:"assets/private_tours/flag3.png", Name:"Thailand"},
  { id: 4, image:"assets/private_tours/flag4.png", Name:"Cambodia"},
  { id: 5, image:"assets/private_tours/flag5.png", Name:"Nepal"},
  { id: 6, image:"assets/private_tours/flag27.png", Name:"Morocco"},
  { id: 7, image:"assets/private_tours/flag6.png", Name:"Maldives"},
  { id: 8, image:"assets/private_tours/flag7.png", Name:"Egypt"},
  { id: 9, image:"assets/private_tours/flag8.png", Name:"Mexico"},
  { id: 10, image:"assets/private_tours/flag9.png", Name:"Peru"},
  { id: 11, image:"assets/private_tours/flag10.png", Name:"Ecuador"},
  { id: 12, image:"assets/private_tours/flag11.png", Name:"Romania"},
  { id: 13, image:"assets/private_tours/flag12.png", Name:"Portugal"},
  { id: 14, image:"assets/private_tours/flag13.png", Name:"Spain"},
  { id: 15, image:"assets/private_tours/flag14.png", Name:"Iceland"},
  { id: 16, image:"assets/private_tours/flag15.png", Name:"Bosnia"},
  { id: 17, image:"assets/private_tours/flag16.png", Name:"Montenegro"},
  { id: 18, image:"assets/private_tours/flag17.png", Name:"georgia"},
  { id: 19, image:"assets/private_tours/flag18.png", Name:"Armania"},
  { id: 20, image:"assets/private_tours/flag19.png", Name:"Turkey"},
  { id: 21, image:"assets/private_tours/flag20.png", Name:"Greece"},
  { id: 22, image:"assets/private_tours/flag21.png", Name:"Iraq"},
  { id: 23, image:"assets/private_tours/flag22.png", Name:"Jordan"},
  { id: 24, image:"assets/private_tours/flag23.png", Name:"Kyrgyzstan"},
  { id: 25, image:"assets/private_tours/flag24.png", Name:"Uzbekistan"},
  { id: 26, image:"assets/private_tours/flag25.png", Name:"Tajikistan"},
  { id: 27, image:"assets/private_tours/flag26.png", Name:"Turkmenistan"},
]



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
          <div className=" container flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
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
            className="container mt-8 md:mt-10 w-full h-auto"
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
      
      <div className='container pt-[285px]'>
        <div className='max-w-[794px] mx-auto pb-[40px]'>
          <p className='font-inter font-bold text-[40px] flex justify-center'>NICHES</p>
           <p className='font-inter text-[24px]'>Some of the niches that we’ve organized private tours around include:</p>
        </div>
        <div>
        <CardSection Cards={Cards} />
        </div>
      </div>

      <div className='container pt-[285px]'>
        <div className='max-w-[794px] mx-auto pb-[40px]'>
          <p className='font-inter font-bold text-[40px] flex justify-center'>COUNTRIES</p>
           <p className='font-inter text-[24px]'>Some of the countries we’ve organized private tours to include:</p>
        </div>
        <div>
        <Flag Flags={Flags}/>
        </div>
      </div>


      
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



    </>
  )
}

export default Privatetour;