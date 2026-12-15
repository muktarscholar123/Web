import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, Wheat } from 'lucide-react';
import PageContainer from './PageContainer';
import { COMPANY_INFO } from '../../data/company';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/commodities', label: 'Commodities' },
  { to: '/request-a-quote', label: 'Request a Quote' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <PageContainer>
        <div className="site-footer__grid">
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
            <p className="site-footer__description">{COMPANY_INFO.shortDescription}</p>
          </div>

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

          <div>
            <h2 className="site-footer__heading">Contact Details</h2>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <MapPin size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.address}</span>
              </li>
              <li className="site-footer__contact-item">
                <Phone size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.phone}</span>
              </li>
              <li className="site-footer__contact-item">
                <Mail size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.email}</span>
              </li>
              <li className="site-footer__contact-item">
                <Clock size={16} className="site-footer__contact-icon" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Frontend preview build — company details marked in brackets await owner confirmation.</p>
        </div>
      </PageContainer>
    </footer>
  );
}
