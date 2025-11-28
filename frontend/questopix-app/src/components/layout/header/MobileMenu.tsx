import React from 'react'
import { Link } from '@tanstack/react-router'
import PathConstants from 'src/routes/PathConstants'

export interface MobileMenuProps {
  onClose?: () => void
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ onClose }) => {
  return (
    <div className="md:hidden mt-4 pb-4 space-y-4">
      <Link to={PathConstants.LOGIN} className="block text-white hover:text-teal-400 transition-colors" onClick={onClose}>Přihlásit se</Link>
      <Link to={PathConstants.LOGIN} className="block bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors text-center" onClick={onClose}>Začít zdarma</Link>
    </div>
  )
}
