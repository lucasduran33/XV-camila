import { Instagram } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-divider" />
      <p className="footer-name">Camila</p>
      <p className="footer-year">2026</p>
      <div className="footer-socials">
        <a href="https://www.instagram.com/durancamila__/" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
          <Instagram size={18} />
        </a>
        <a href="https://wa.me/543856186025" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="WhatsApp">
          <FaWhatsapp size={18} />
        </a>
      </div>
    </footer>
  );
}
