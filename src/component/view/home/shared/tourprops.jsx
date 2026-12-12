import { IoMdContacts } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";

const TourProps = ({ tour }) => {
  return (
    <div className="w-full max-w-[468px] overflow-hidden rounded-[20px] bg-white shadow-2xl">
      <img
        src={tour.image}
        alt={tour.name}
        className="h-[200px] w-full sm:h-[250px] object-cover rounded-t-[20px]"
      />

      <div className="p-4">
        <p className="text-[#2D2D2D] font-inter font-bold text-[18px] min-[460px]:text-[20px]">
          {tour.name}
        </p>

        <p className="text-[#2D2D2D] font-inter font-medium text-[15px] leading-[22px] min-[460px]:text-[18px] min-[460px]:leading-[26px]">
          Join our unique journey into the heart of Mexico! We'll dive into the
          rich history, flavorful cuisine, city and village life and vibrant
          cultures in a style you won't want to miss!
        </p>

        {/* Spots + location: wraps onto two lines on narrow screens instead of squeezing */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
          <div className="flex items-center gap-2">
            <IoMdContacts className="shrink-0 text-[#2D2D2D] text-[22px] min-[460px]:text-[26px]" />
            <p className="text-[#2D2D2D] font-inter font-medium whitespace-nowrap text-[15px] min-[460px]:text-[20px]">
              10 out of 12 spots booked
            </p>
          </div>

          <div className="flex items-center gap-1">
            <IoLocationOutline className="shrink-0 text-red-600 text-[22px] min-[460px]:text-[26px]" />
            <p className="text-[15px] min-[460px]:text-[20px]">Mexico</p>
          </div>
        </div>

        {/* Date: icon stays fixed, text wraps beside it */}
        <div className="flex items-start gap-3 pt-[10px] min-[460px]:gap-4">
          <SlCalender className="shrink-0 mt-[3px] text-[18px] min-[460px]:mt-1 min-[460px]:text-[24px]" />
          <div className="flex flex-wrap gap-x-2 text-[15px] min-[460px]:text-[20px]">
            <p className="whitespace-nowrap">Nov 08 — Nov 17, 2024</p>
            <p className="whitespace-nowrap text-[#2D2D2D]">(10 days)</p>
          </div>
        </div>

        <div className="flex justify-center pt-[25px]">
          <button className="w-full max-w-[448px] rounded-[20px] border border-[#1E365C] py-[10px] text-[15px] min-[460px]:text-[16px]">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourProps;