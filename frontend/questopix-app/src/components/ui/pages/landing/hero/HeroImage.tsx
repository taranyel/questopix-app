import React from 'react'

export const HeroImage: React.FC = () => {
  return (
    <div className="flex-shrink-0 w-full lg:w-auto max-w-md lg:max-w-none">
      <div className="relative w-full aspect-square lg:w-[400px] lg:h-[400px] xl:w-[522px] xl:h-[522px] rounded-3xl overflow-hidden bg-gradient-to-br from-teal-500/20 to-blue-500/20 border border-teal-500/30">
        <div className="w-full h-full flex items-center justify-center text-teal-400/50">
          <img src="/assets/image.svg" alt="image" className="w-20 h-20 md:w-32 md:h-32" />
        </div>
      </div>
    </div>
  )
}
