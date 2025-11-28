import { Link } from '@tanstack/react-router'
import { Container } from '../ui/Container'
import { FooterColumn } from './footer/FooterColumn'
import PathConstants from 'src/routes/PathConstants'

export const Footer = () => {
  return (
    <footer className="bg-background-primary border-t border-background-tertiary">
      <Container className="py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-20 mb-8 md:mb-11">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-text-primary text-2xl md:text-3xl font-bold mb-3 md:mb-4">Questopix.</h3>
            <p className="text-text-secondary text-sm leading-relaxed">No-code platforma pro tvorbu venkovních GPS her.</p>
          </div>

          {/* Product */}
          <FooterColumn title="Produkt">
            <ul className="space-y-2.5 md:space-y-3.5">
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">Marketplace</a>
              </li>
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">Editor her</a>
              </li>
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">Mobilní appka</a>
              </li>
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">Dokumentace</a>
              </li>
            </ul>
          </FooterColumn>

          {/* About */}
          <FooterColumn title="O projektu">
            <ul className="space-y-2.5 md:space-y-3.5">
              <li>
                <Link to={PathConstants.LOGIN} className="text-text-secondary hover:text-text-primary transition-colors text-sm">Přihlášení</Link>
              </li>
              <li>
                <Link to={PathConstants.LOGIN} className="text-text-secondary hover:text-text-primary transition-colors text-sm">Registrace</Link>
              </li>
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">Kontakt</a>
              </li>
              <li>
                <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">O nás</a>
              </li>
            </ul>
          </FooterColumn>
        </div>

        {/* Copyright */}
        <div className="pt-6 md:pt-8 border-t border-background-tertiary">
          <p className="text-text-secondary text-xs md:text-sm text-center">© 2025 Questonix – projekt realizovaný v rámci bakalářské práce a PM2</p>
        </div>
      </Container>
    </footer>
  )
}
