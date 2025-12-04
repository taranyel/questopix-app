import { Link } from '@tanstack/react-router'
import { Container } from '../ui/Container'
import { FooterColumn } from './footer/FooterColumn'
import PathConstants from 'src/routes/PathConstants'
import { STRINGS } from 'src/lib/strings'

export const Footer = () => {
  return (
    <footer className="bg-background-primary border-t border-background-tertiary">
      <Container className="py-8 md:py-12">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-8 md:gap-12 mb-8 md:mb-11">
          {/* Company Info */}
          <div className="flex-shrink-0 max-w-xs">
            <h3 className="text-text-primary text-2xl md:text-3xl font-bold mb-3 md:mb-4">{STRINGS.app.name}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{STRINGS.footer.description}</p>
          </div>

          {/* Navigation Columns */}
          <div className="flex flex-col sm:flex-row gap-8 md:gap-16 lg:gap-24">
            {/* Product */}
            <FooterColumn title={STRINGS.footer.columns.product.title}>
              <ul className="space-y-2.5 md:space-y-3.5">
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.product.links[0]}</a>
                </li>
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.product.links[1]}</a>
                </li>
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.product.links[2]}</a>
                </li>
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.product.links[3]}</a>
                </li>
              </ul>
            </FooterColumn>

            {/* About */}
            <FooterColumn title={STRINGS.footer.columns.about.title}>
              <ul className="space-y-2.5 md:space-y-3.5">
                <li>
                  <Link to={PathConstants.LOGIN} className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.about.links[0]}</Link>
                </li>
                <li>
                  <Link to={PathConstants.LOGIN} className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.about.links[1]}</Link>
                </li>
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.about.links[2]}</a>
                </li>
                <li>
                  <a href="#" title="Coming soon" aria-disabled="true" className="text-text-secondary hover:text-text-primary transition-colors text-sm">{STRINGS.footer.columns.about.links[3]}</a>
                </li>
              </ul>
            </FooterColumn>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 md:pt-8 border-t border-background-tertiary">
          <p className="text-text-secondary text-xs md:text-sm text-center">{STRINGS.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
