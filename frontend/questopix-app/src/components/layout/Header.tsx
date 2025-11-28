import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Container } from '../ui/Container'
import { NavLinks } from './header/NavLinks'
import { MobileMenu } from './header/MobileMenu'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-background-primary border-b border-background-tertiary">
      <Container className="py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-white text-2xl md:text-3xl font-bold">
            Questopix.
          </Link>

          <NavLinks />

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2" aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} />}
      </Container>
    </header>
  )
}
