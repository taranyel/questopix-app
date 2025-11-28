import React from 'react'
import { Map } from 'lucide-react'

type MapPreviewProps = {
  className?: string;
}

export const MapPreview: React.FC<MapPreviewProps> = ({ className }) => {
  return (
    <div
      className={
        `relative w-full aspect-[616/589] bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-2xl border border-teal-500/30 overflow-hidden ${className}`
      }
    >
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-teal-400/50">
          <Map className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-2 md:mb-4" />
          <p className="text-base md:text-lg">Editor Preview</p>
        </div>
      </div>
    </div>
  )
}