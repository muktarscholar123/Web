import { Link } from 'react-router-dom';
import { Clock, Lock, Mail, MapPin, MessageCircle, Phone, Wheat } from 'lucide-react';
import PageContainer from './PageContainer';
import { useSiteData } from '../../context/SiteDataContext';
import { buildWhatsAppLink, isConfirmedContactValue } from '../../utils/whatsapp';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Our Products' },
  { to: '/services', label: 'Our Services' },
  { to: '/request-a-quote', label: 'Request a Quote' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const { siteContent, products, services } = useSiteData();
  const year = new Date().getFullYear();

  const contact = siteContent.contact || {};
  const socialLinks = Object.entries(siteContent.socialLinks || {}).filter(
    ([, url]) => typeof url === 'string' && url.startsWith('http')
  );
  const whatsappUrl = buildWhatsAppLink(contact.whatsappNumber, { type: 'general' });

  const topProducts = products.slice(0, 4);
  const topServices = services.slice(0, 4);

  return (
    <footer className="site-footer">
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <Link to="/" className="footer-brand" aria-label="MUKSAFAL Agric and Trading home">
              <span className="footer-brand__icon" aria-hidden="true">
                <Wheat size={20} />
              </span>
              <span>
                <span className="footer-brand__name">MUKSAFAL</span>
                <span className="footer-brand__sub">Agric &amp; Trading</span>
              </span>
            </Link>
            <p className="site-footer__description">{siteContent.shortDescription}</p>
            {socialLinks.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/25 px-2.5 py-1 text-xs font-semibold capitalize text-white/90 transition hover:border-brand-gold hover:text-brand-gold"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="site-footer__heading">Quick Links</h2>
            <ul className="site-footer__links">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Services */}
          <div>
            <h2 className="site-footer__heading">Products &amp; Services</h2>
            <ul className="site-footer__links">
              {topProducts.map((prod) => (
                <li key={prod.id}>
                  <Link to={`/products/${prod.slug}`} className="site-footer__link">
                    {prod.name}
                  </Link>
                </li>
              ))}
              {topServices.slice(0, 2).map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services/${svc.slug}`} className="site-footer__link">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="site-footer__heading">Contact Information</h2>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <MapPin size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="site-footer__contact-item">
                <Phone size={16} className="site-footer__contact-icon" aria-hidden="true" />
                {isConfirmedContactValue(contact.phone) ? (
                  <a href={`tel:${contact.phone}`} className="site-footer__link">
                    {contact.phone}
                  </a>
                ) : (
                  <span>{contact.phone}</span>
                )}
              </li>
              <li className="site-footer__contact-item">
                <Mail size={16} className="site-footer__contact-icon" aria-hidden="true" />
                {isConfirmedContactValue(contact.email) ? (
                  <a href={`mailto:${contact.email}`} className="site-footer__link">
                    {contact.email}
                  </a>
                ) : (
                  <span>{contact.email}</span>
                )}
              </li>
              <li className="site-footer__contact-item">
                <Clock size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{contact.businessHours}</span>
              </li>
              {whatsappUrl ? (
                <li className="site-footer__contact-item">
                  <MessageCircle size={16} className="site-footer__contact-icon" aria-hidden="true" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {year} {siteContent.companyName || 'MUKSAFAL Agric & Trading'}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="site-footer__link text-xs">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="site-footer__link text-xs">
              Terms of Use
            </Link>
            <Link
              to="/admin/login"
              className="site-footer__link inline-flex items-center gap-1 text-xs opacity-80"
            >
              <Lock size={12} aria-hidden="true" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
