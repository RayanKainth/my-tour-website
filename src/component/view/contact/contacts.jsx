import React from 'react'

const Contacts = () => {
  return (
    <>
 
 <div className="relative">

<div className="w-full h-[220px] sm:h-[280px] lg:h-[360px] bg-[url('/assets/contact_us/contact1.png')] bg-cover bg-center bg-no-repeat relative">
  <div className="absolute inset-0 bg-gradient-to-t from-[#1E365C]/90 via-[#1E365C]/60 to-transparent"></div>
  <div className="container mx-auto px-4 h-full relative z-10 flex justify-center items-center">
    <p className="text-white text-[32px] sm:text-[52px] lg:text-[64px] font-inter font-bold text-center">
      CONTACT US
    </p>
  </div>
</div>
</div>

<section className="w-full bg-[#1F365C] bg-[linear-gradient(to_bottom,#3E5273_0px,#1F365C_180px)] px-4 pt-[80px] pb-[64px] font-inter sm:px-8 lg:pt-[160px] lg:pb-[90px]">
    <h2 className='mx-auto max-w-[1440px] text-center text-[22px] font-bold font-inter leading-[1.2] text-white sm:text-[30px] lg:text-[40px]'>HELLO! HAVE A QUESTION?</h2>
  <h2 className="mx-auto max-w-[1440px] pt-[20px] text-center text-[20px] font-inter leading-[1.2] text-white sm:text-[30px] lg:text-[22px]">
  We’re here to help. If you have any questions or simply want to chat, let us know below. We’ll{" "}
    <br className="hidden xl:block" />
     always reply quickly.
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

export default Contacts