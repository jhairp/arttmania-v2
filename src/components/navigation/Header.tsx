import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Flag,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Skull,
  Sparkles,
  PartyPopper
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { HummingbirdIcon } from '../common/HummingbirdIcon';
import { COMPANY_INFO } from '../../data/company';
import { useSeasonalTheme } from '../../hooks/useSeasonalTheme';
import { SeasonCategory } from '../../data/seasonal';
import { useSeasons } from '../../hooks/useClientNow';
import { PATHS, collectionPath } from '../../routes/paths';
import { GiftBow, ChristmasHeaderLights } from '../seasonal';
import { LiveButton } from './LiveButton';
import './Header.css';

const SEASON_ICONS: Record<SeasonCategory['iconName'], React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Flag,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Skull,
  Sparkles,
  PartyPopper
};

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', to: PATHS.home },
  { id: 'catalogo', label: 'Catálogo', to: PATHS.catalog },
  { id: 'personalizar', label: 'Personalizador', to: PATHS.customizer },
  { id: 'servicios', label: 'Servicios', to: PATHS.services },
  { id: 'nosotros', label: 'Nosotros', to: PATHS.about }
] as const;

/** Sección activa del menú según la URL actual. */
const activeIdFor = (pathname: string): string => {
  const match = NAV_ITEMS.find((item) => item.to !== '/' && (pathname === item.to || pathname.startsWith(`${item.to}/`)));
  return match ? match.id : pathname === '/' ? 'inicio' : '';
};

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const activeSection = activeIdFor(pathname);
  const SEASONS = useSeasons();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { isChristmas, config } = useSeasonalTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const navItems = NAV_ITEMS;

  return (
    <header className={`header-wrapper ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner">
        {/* Brand Logo */}
        <Link
          to={PATHS.home}
          onClick={closeMenu}
          className="brand-link"
          aria-label="ARTTMANIA Inicio"
        >
          <img
            src={isChristmas ? config.assets.logoHeader : COMPANY_INFO.logo}
            alt="ARTTMANIA - Impresión y Personalización"
            className="brand-logo-img"
            onError={(e) => {
              if (isChristmas && !e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = 'true';
                e.currentTarget.src = '/logo/art_mania_navideno.webp';
              }
            }}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navegación principal">
          <ul className="nav-links-desktop">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.to}
                  onClick={closeMenu}
                  className={`nav-link-item ${activeSection === item.id ? 'active' : ''}`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions: Cart + WhatsApp CTA + Mobile Menu Button */}
        <div className="nav-actions">
          <LiveButton />
          {/* Cart Button */}
          <button
            type="button"
            className="cart-toggle-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Ver carrito de compras (${cartCount} productos)`}
          >
            {isChristmas && <GiftBow size="sm" position="top-left" style={{ top: '-4px', left: '-4px' }} />}
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          {/* Quick WhatsApp CTA (Desktop) */}
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hola%20ARTTMANIA,%20deseo%20hacer%20una%20consulta.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            style={{ display: 'none' }}
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-links-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="mobile-link-item"
                onClick={closeMenu}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} opacity={0.6} />
              </Link>
            </li>
          ))}
        </ul>

        {/* Campañas y Temporadas (ordenadas por fecha más próxima) */}
        <div className="mobile-seasonal-section">
          <span className="mobile-seasonal-title">Temporadas & Campañas</span>
          <div className="mobile-seasonal-grid">
            {SEASONS.map((s) => {
              const Icon = SEASON_ICONS[s.iconName] || TreePine;
              return (
                <Link
                  key={s.id}
                  to={collectionPath(s.id)}
                  className="mobile-seasonal-btn"
                  style={{ ['--season-btn-color' as string]: s.accent }}
                  onClick={closeMenu}
                >
                  <Icon size={16} />
                  <span>{s.shortName}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsCartOpen(true);
            }}
          >
            <ShoppingBag size={18} />
            <span>Ver Cotización ({cartCount} artículos)</span>
          </button>

          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hola%20ARTTMANIA,%20deseo%20hacer%20una%20consulta.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={18} />
            <span>Contactar por WhatsApp</span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: 0.6, fontSize: '0.8rem', marginTop: '0.5rem' }}>
            <HummingbirdIcon size={20} animated />
            <span>ARTTMANIA • Impresión & Merchandising</span>
          </div>
        </div>
      </div>

      {/* Guirnalda sutil navideña */}
      {isChristmas && <ChristmasHeaderLights />}
    </header>
  );
};
