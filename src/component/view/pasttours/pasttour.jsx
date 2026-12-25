import React from 'react'
const Images = [
    { id: 1, image: "/assets/past_tours/past2.png" },
    { id: 2, image: "/assets/past_tours/past3.png" },
    { id: 3, image: "/assets/past_tours/past4.png" },
    { id: 4, image: "/assets/past_tours/past5.png" },
    { id: 5, image: "/assets/past_tours/past6.png" },
    { id: 6, image: "/assets/past_tours/past7.png" },
    { id: 7, image: "/assets/past_tours/past8.png" },
    { id: 8, image: "/assets/past_tours/past9.png" },
    { id: 9, image: "/assets/past_tours/past10.png" },
    { id: 10, image: "/assets/past_tours/past11.png" },
    { id: 11, image: "/assets/past_tours/past12.png" },
    { id: 12, image: "/assets/past_tours/past13.png" },
    { id: 13, image: "/assets/past_tours/past14.png" },
    { id: 14, image: "/assets/past_tours/past15.png" },
    { id: 15, image: "/assets/past_tours/past16.png" },
    { id: 16, image: "/assets/past_tours/past17.png" },
    { id: 17, image: "/assets/past_tours/past18.png" },
    { id: 18, image: "/assets/past_tours/past19.png" },
    { id: 19, image: "/assets/past_tours/past20.png" },
    { id: 20, image: "/assets/past_tours/past21.png" },
    { id: 21, image: "/assets/past_tours/past22.png" },
    { id: 22, image: "/assets/past_tours/past23.png" },
    { id: 23, image: "/assets/past_tours/past24.png" },
    { id: 24, image: "/assets/past_tours/past25.png" },
    { id: 25, image: "/assets/past_tours/past26.png" },
  ];

const Pasttour = () => {
  return (
    <>
  <div className="relative">

<div className="w-full h-[220px] sm:h-[280px] lg:h-[360px] bg-[url('/assets/past_tours/past1.png')] bg-cover bg-center bg-no-repeat relative">
  <div className="absolute inset-0 bg-gradient-to-t from-[#1E365C]/90 via-[#1E365C]/60 to-transparent"></div>
  <div className="container mx-auto px-4 h-full relative z-10 flex justify-center items-center">
    <p className="text-white text-[32px] sm:text-[52px] lg:text-[64px] font-inter font-bold text-center">
      PAST TOURS
    </p>
  </div>
</div>
</div>

<div className="container mx-auto pt-[30px] px-4 sm:px-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

  {Images.map((item, index) => (
    <div
      key={item.id}
      className={index === 24 ? "col-span-full" : ""}
    >
      <img
        src={item.image}
        alt={`Gallery image ${item.id}`}
        className="w-full h-full object-cover"
      />
    </div>
  ))}
</div>



<section className="w-full bg-[#1F365C] bg-[linear-gradient(to_bottom,#3E5273_0px,#1F365C_180px)] px-4 pt-[80px] pb-[64px] font-inter sm:px-8 lg:pt-[160px] lg:pb-[90px]">
  <h2 className="mx-auto max-w-[1440px] text-center text-[22px] font-extrabold uppercase leading-[1.2] text-white sm:text-[30px] lg:text-[40px]">
    If you have any questions, simply get in touch. We’re here to{" "}
    <br className="hidden xl:block" />
    help and we always reply quickly.
  </h2>

  <form
    onSubmit={(e) => e.preventDefault()}
    className="mx-auto mt-10 w-full max-w-[1218px] lg:mt-[80px]"
  >
    <div className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-10 lg:gap-x-[80px] lg:gap-y-10">
      <div>
        <label htmlFor="firstName" className="mb-3 block text-[16px] lg:text-[20px] text-white">First Name</label>
        <input id="firstName" name="firstName" type="text" placeholder="Write" className="w-full h-[56px] lg:h-[64px] rounded-[10px] border border-white/20 bg-transparent px-5 text-[16px] text-white placeholder:text-white/80 outline-none focus:border-white/70" />
      </div>

      <div>
        <label htmlFor="lastName" className="mb-3 block text-[16px] lg:text-[20px] text-white">Last Name</label>
        <input id="lastName" name="lastName" type="text" placeholder="Write" className="w-full h-[56px] lg:h-[64px] rounded-[10px] border border-white/20 bg-transparent px-5 text-[16px] text-white placeholder:text-white/80 outline-none focus:border-white/70" />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="email" className="mb-3 block text-[16px] lg:text-[20px] text-white">Email Address</label>
        <input id="email" name="email" type="email" placeholder="Write" className="w-full h-[56px] lg:h-[64px] rounded-[10px] border border-white/20 bg-transparent px-5 text-[16px] text-white placeholder:text-white/80 outline-none focus:border-white/70" />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="message" className="mb-3 block text-[16px] lg:text-[20px] text-white">Message</label>
        <textarea id="message" name="message" placeholder="Write" className="block w-full h-[180px] lg:h-[230px] resize-y rounded-[10px] border border-white/20 bg-transparent px-5 py-4 text-[16px] text-white placeholder:text-white/80 outline-none focus:border-white/70" />
      </div>
    </div>

    <button
      type="submit"
      className="mx-auto mt-10 flex h-[54px] w-full items-center justify-center rounded-full bg-[#E8492C] text-[18px] font-bold text-white hover:bg-[#d13e23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:w-[172px] lg:mt-[80px]"
    >
      Submit
    </button>
  </form>
</section>


    </>
  )
}

export default Pasttour