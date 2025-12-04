import React from 'react'

type MapPreviewProps = {
  className?: string;
}

export const MapPreview: React.FC<MapPreviewProps> = ({ className }) => {
  return (
    <div
      className={
        `relative w-full aspect-[616/589] rounded-2xl overflow-hidden ${className}`
      }
    >
      <img
        src="/assets/landingPage/editorMap.png"
        alt="Questopix editor map interface"
        className="w-full h-full object-cover"
      />
    </div>
  )
}