import React from 'react'

const Cardsection = ({ Cards }) => {
  return (
    <>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 px-4 sm:px-6 xl:px-0 py-8">

        {Cards.map((card) => (
          <div
            key={card.id}
            className="w-full max-w-[325px] mx-auto border border-gray-200 rounded-[10px] p-6 sm:p-8 flex flex-col items-center"
          >

            <img
              src={card.image}
              alt={card.description}
              className="w-[100px] object-cover"
            />

            <h2 className="text-[18px] sm:text-[24px] font-inter pt-[30px] text-center break-words">
              {card.description}
            </h2>

          </div>
        ))}

      </div>
    </>
  )
}

export default Cardsection;