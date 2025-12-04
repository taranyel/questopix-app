import React from 'react'

export const HeroImage: React.FC = () => {
  return (
    <div className="flex-shrink-0 w-full lg:w-auto max-w-md lg:max-w-none">
      <div className="relative w-full aspect-square lg:w-[400px] lg:h-[400px] xl:w-[522px] xl:h-[522px] rounded-3xl overflow-hidden">
        <img
          src="/assets/landingPage/introductionPromo.png"
          alt="Questopix GPS game editor preview"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
