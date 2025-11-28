import React from 'react'
import { Link } from '@tanstack/react-router'
import PathConstants from 'src/routes/PathConstants'

export const NavLinks: React.FC = () => {
  return (
    <div className="hidden md:flex items-center gap-6">
      <Link to={PathConstants.LOGIN} className="text-white hover:text-teal-400 transition-colors">Přihlásit se</Link>
      <Link to={PathConstants.LOGIN} className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors">Začít zdarma</Link>
    </div>
  )
}
