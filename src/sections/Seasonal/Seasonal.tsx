import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { imgSize } from '../../utils/imageSize';
import { Link } from 'react-router-dom';
import { PATHS } from '../../routes/paths';
import {
  Clock,
  Calendar,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  FileDown,
  Check,
  ChevronDown,
  ChevronUp,
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Flag,
  Skull,
  PartyPopper,
  Sparkles,
  ArrowRight,
  Eye
} from 'lucide-react';
import { Product } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { ProductDetailModal } from '../../components/products/ProductDetailModal';
import { useSeasons, useClientNow } from '../../hooks/useClientNow';
import { useIsMobile } from '../../hooks/useIsMobile';
import {
  SEASONAL_ITEMS,
  isSeasonCountdownActive,
  SeasonCategory,
  SeasonalItem,
  seasonalItemToProduct,
  buildSeasonalWhatsAppUrl,
  buildSeasonalCatalogPdfUrl
} from '../../data/seasonal';
import {
  NAVIDAD_TIPO_LABELS,
  NAVIDAD_TEMA_LABELS,
  NavidadTipo,
  NavidadTema,
  countFilters,
  ordenarPapelesNavidad,
  navidadTipo,
  navidadTema
} from '../../data/navidadMaterial';
import { useCart } from '../../context/CartContext';
import { useSeasonalTheme } from '../../hooks/useSeasonalTheme';
import { ChristmasTreeIcon, ChristmasSparkleIcon } from '../../components/seasonal/ChristmasSVGs';
import { GiftBow } from '../../components/seasonal/GiftBow';
import './Seasonal.css';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

// Icon mapping per season
const SEASON_ICONS: Record<SeasonCategory['iconName'], React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  TreePine,
  Ghost,
  Heart,
  Award,
  Flower2,
  Coffee,
  Shirt,
  Crown,
  Gift,
  Flag,
  Skull,
  Sparkles,
  PartyPopper
};

export const Seasonal: React.FC<{ seasonId?: SeasonCategory['id']; hideTabs?: boolean; titleAs?: 'h1' | 'h2' }> = ({ seasonId, hideTabs, titleAs: TitleTag = 'h2' }) => {
  const SEASONS = useSeasons();
  const now = useClientNow();
  const { isChristmas, config } = useSeasonalTheme();
  const [activeSeasonId, setActiveSeasonId] = useState<SeasonCategory['id']>(seasonId ?? 'navidad');
  useEffect(() => { if (seasonId) setActiveSeasonId(seasonId); }, [seasonId]);
  const [xmasTipo, setXmasTipo] = useState<NavidadTipo | 'all'>('all');
  const [xmasTema, setXmasTema] = useState<NavidadTema | 'all'>('all');
  const [halloweenCategoryFilter, setHalloweenCategoryFilter] = useState<'all' | 'destacados' | 'terror' | 'mistico' | 'gamer'>('all');
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [addedItems, setAddedItems] = useState<{ [id: string]: boolean }>({});
  const [slideStepById, setSlideStepById] = useState<{ [id: string]: number }>({});
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  const [cardDragOffset, setCardDragOffset] = useState<number>(0);
  const dragStartXRef = React.useRef<number>(0);
  const dragDistRef = React.useRef<number>(0);
  const { addItem, setIsCartOpen } = useCart();

  // Cambio automático continuo con efecto de arrastre hacia la izquierda para los canguros
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const dualViewItems = SEASONAL_ITEMS.filter((i) => i.seasonId === activeSeasonId && !!i.backImage);
    if (dualViewItems.length === 0 || reducedMotion) return;

    const timer = setInterval(() => {
      setSlideStepById((prev) => {
        const next = { ...prev };
        dualViewItems.forEach((item) => {
          if (draggingCardId !== item.id) {
            next[item.id] = (prev[item.id] || 0) + 1;
          }
        });
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [activeSeasonId, draggingCardId, reducedMotion]);

  // Mismo formato de paginación progresiva que el Catálogo Oficial (8 móvil, 12 desktop)
  const isMobile = useIsMobile();
  const PAGE_SIZE = isMobile ? 8 : 12;
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeSeasonId, xmasTipo, xmasTema, halloweenCategoryFilter, PAGE_SIZE]);

  const currentSeason = SEASONS.find((s) => s.id === activeSeasonId) || SEASONS[0];

  const filteredSeasonItems = SEASONAL_ITEMS.filter((item) => {
    if (item.seasonId !== activeSeasonId) return false;
    if (activeSeasonId === 'navidad') {
      if (xmasTipo !== 'all' && navidadTipo(item.id) !== xmasTipo) return false;
      if (xmasTema !== 'all' && navidadTema(item.id) !== xmasTema) return false;
    }
    if (activeSeasonId === 'halloween') {
      if (halloweenCategoryFilter === 'destacados') {
        return !!item.featured;
      }
      if (halloweenCategoryFilter === 'terror') {
        return /modelo-h(03|04|05|07|08|09|10|11)$/.test(item.id);
      }
      if (halloweenCategoryFilter === 'mistico') {
        return /modelo-h(01|02|06|13|15)$/.test(item.id);
      }
      if (halloweenCategoryFilter === 'gamer') {
        return /modelo-h(12|14)$/.test(item.id);
      }
    }
    return true;
  });

  // Siempre del más barato al más caro, según el precio que se muestra en la tarjeta (con la excepción de los papeles en Navidad)
  const isCountdownActive = isSeasonCountdownActive(activeSeasonId, now);
  const isDiscountActive = isCountdownActive;
  const shownPrice = (item: SeasonalItem) => (isDiscountActive ? item.promoPrice : item.originalPrice);
  const itemsByPrice = [...filteredSeasonItems].sort((a, b) => shownPrice(a) - shownPrice(b));
  const itemsInActiveSeason = activeSeasonId === 'navidad' ? ordenarPapelesNavidad(itemsByPrice) : itemsByPrice;

  // Filtros de Navidad: primero los que tienen más productos
  const xmasIds = SEASONAL_ITEMS.filter((i) => i.seasonId === 'navidad').map((i) => i.id);
  const xmasTipoFilters = countFilters(xmasIds, navidadTipo);
  const xmasIdsInTipo = xmasTipo === 'all' ? xmasIds : xmasIds.filter((id) => navidadTipo(id) === xmasTipo);
  const xmasTemaFilters = countFilters(xmasIdsInTipo, navidadTema);

  const visibleItems = itemsInActiveSeason.slice(0, visibleCount);
  const remainingCount = itemsInActiveSeason.length - visibleCount;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  // Live Countdown logic
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date(currentSeason.targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds, isExpired: false });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [currentSeason]);

  const handleAddToCart = (item: SeasonalItem) => {
    const product = seasonalItemToProduct(item, isDiscountActive);
    addItem({
      productId: product.id,
      product: product,
      quantity: product.minQuantity || 1,
      selectedColor: product.colors[0]?.name || 'Edición Temporada',
      selectedSize: product.sizes[0] || 'Estándar',
      selectedTechnique: item.techniques[0],
      unitPrice: product.price
    });
    setIsCartOpen(true);

    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section
      id="temporadas"
      className="seasonal-section section-padding"
      style={
        {
          '--season-accent': currentSeason.accent,
          '--season-accent-soft': currentSeason.accentSoft,
          '--season-tint': currentSeason.surfaceTint,
          '--season-gradient': currentSeason.gradient
        } as React.CSSProperties
      }
    >
      {/* Dynamic ambient glow behind section */}
      <div className="seasonal-glow" aria-hidden="true" />

      {/* Subtle geometric pattern overlay */}
      <div className="seasonal-pattern-bg" aria-hidden="true" />

      <div className="container seasonal-container">
        {/* Section Header */}
        <div className="section-header">
          {isChristmas && activeSeasonId === 'navidad' && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#D4AF37', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              <ChristmasSparkleIcon size={14} color="#D4AF37" />
              <span>{config.texts.greeting}</span>
              <ChristmasSparkleIcon size={14} color="#D4AF37" />
            </div>
          )}
          <div className="section-tag seasonal-tag">
            <span className="dot" />
            <span>{currentSeason.badgeText}</span>
          </div>
          <TitleTag className="section-title">
            Catálogo <span className="seasonal-text-highlight">{currentSeason.shortName}</span>
          </TitleTag>
        </div>

        {/* Season Selector Tabs */}
        <div className="season-tabs-wrapper" style={hideTabs ? { display: 'none' } : undefined}>
          <div className="season-tabs-row" role="tablist" aria-label="Seleccionar temporada">
            {SEASONS.map((season) => {
              const isActive = season.id === activeSeasonId;
              const SeasonIcon = SEASON_ICONS[season.iconName];
              return (
                <button
                  key={season.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`season-panel-${season.id}`}
                  className={`season-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveSeasonId(season.id)}
                >
                  <SeasonIcon size={18} strokeWidth={1.8} className="season-tab-icon" />
                  <span className="season-tab-label">{season.shortName}</span>
                  {isActive && <span className="season-tab-indicator" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Countdown Banner: Se activa exactamente 1 mes antes de la fecha del evento */}
        {currentSeason.hasCountdown !== false && isCountdownActive && (
          <div className="seasonal-countdown-banner" role="region" aria-label="Cuenta regresiva de la campaña">
            <div className="countdown-info">
              <div className="countdown-badge">
                <Clock size={14} strokeWidth={2} />
                <span>{currentSeason.badgeText}</span>
              </div>
              <p className="countdown-deadline-text">
                <strong>Cierre de pedidos:</strong> {currentSeason.deadlineLabel.replace('Cierre de pedidos ', '')}
              </p>
            </div>

            {countdown.isExpired ? (
              <div className="countdown-expired-state">
                <span className="countdown-expired-tag">Campaña finalizada</span>
              </div>
            ) : (
              <div className="countdown-right-group">
                <div className="countdown-timer-group" aria-label="Tiempo restante">
                  <div className="countdown-box">
                    <span className="countdown-num">{String(countdown.days).padStart(2, '0')}</span>
                    <span className="countdown-unit">Días</span>
                  </div>
                  <span className="countdown-colon">:</span>
                  <div className="countdown-box">
                    <span className="countdown-num">{String(countdown.hours).padStart(2, '0')}</span>
                    <span className="countdown-unit">Hrs</span>
                  </div>
                  <span className="countdown-colon">:</span>
                  <div className="countdown-box">
                    <span className="countdown-num">{String(countdown.minutes).padStart(2, '0')}</span>
                    <span className="countdown-unit">Min</span>
                  </div>
                  <span className="countdown-colon">:</span>
                  <div className="countdown-box">
                    <span className="countdown-num">{String(countdown.seconds).padStart(2, '0')}</span>
                    <span className="countdown-unit">Seg</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sub-filtro de Colección Navideña 2026 */}
        {activeSeasonId === 'navidad' && (
          <>
            <div className="xmas-filter-bar" role="group" aria-label="Filtrar por producto">
              <button
                type="button"
                aria-pressed={xmasTipo === 'all'}
                className={`xmas-pill-btn ${xmasTipo === 'all' ? 'active' : ''}`}
                onClick={() => { setXmasTipo('all'); setXmasTema('all'); }}
              >
                Todos ({xmasIds.length})
              </button>
              {xmasTipoFilters.map(({ key, count }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={xmasTipo === key}
                  className={`xmas-pill-btn ${xmasTipo === key ? 'active' : ''}`}
                  onClick={() => { setXmasTipo(key); setXmasTema('all'); }}
                >
                  {NAVIDAD_TIPO_LABELS[key]} ({count})
                </button>
              ))}
            </div>
            <div className="xmas-filter-bar xmas-filter-bar--tema" role="group" aria-label="Filtrar por diseño">
              <button
                type="button"
                aria-pressed={xmasTema === 'all'}
                className={`xmas-pill-btn ${xmasTema === 'all' ? 'active' : ''}`}
                onClick={() => setXmasTema('all')}
              >
                Todos los diseños
              </button>
              {xmasTemaFilters.map(({ key, count }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={xmasTema === key}
                  className={`xmas-pill-btn ${xmasTema === key ? 'active' : ''}`}
                  onClick={() => setXmasTema(key)}
                >
                  {NAVIDAD_TEMA_LABELS[key]} ({count})
                </button>
              ))}
            </div>
          </>
        )}

        {/* Sub-filtro de Colección Halloween · Umbría de Arttmania */}
        {activeSeasonId === 'halloween' && (
          <div className="xmas-filter-bar halloween-filter-bar" role="tablist" aria-label="Filtrar colección de Halloween">
            <button
              type="button"
              className={`xmas-pill-btn halloween-pill-btn ${halloweenCategoryFilter === 'all' ? 'active' : ''}`}
              onClick={() => setHalloweenCategoryFilter('all')}
            >
              Todos los Modelos ({SEASONAL_ITEMS.filter((i) => i.seasonId === 'halloween').length})
            </button>
            <button
              type="button"
              className={`xmas-pill-btn halloween-pill-btn ${halloweenCategoryFilter === 'destacados' ? 'active' : ''}`}
              onClick={() => setHalloweenCategoryFilter('destacados')}
            >
              ★ Destacados Umbría
            </button>
            <button
              type="button"
              className={`xmas-pill-btn halloween-pill-btn ${halloweenCategoryFilter === 'terror' ? 'active' : ''}`}
              onClick={() => setHalloweenCategoryFilter('terror')}
            >
              Iconos del Terror (Slashers)
            </button>
            <button
              type="button"
              className={`xmas-pill-btn halloween-pill-btn ${halloweenCategoryFilter === 'mistico' ? 'active' : ''}`}
              onClick={() => setHalloweenCategoryFilter('mistico')}
            >
              Oscuridad & Misticismo
            </button>
            <button
              type="button"
              className={`xmas-pill-btn halloween-pill-btn ${halloweenCategoryFilter === 'gamer' ? 'active' : ''}`}
              onClick={() => setHalloweenCategoryFilter('gamer')}
            >
              Gamer & Anime Dark
            </button>
          </div>
        )}

        {currentSeason.isUpcoming || itemsInActiveSeason.length === 0 ? (
          <div className="seasonal-upcoming-container" role="region" aria-label="Campaña en preparación">
            <div className="seasonal-upcoming-card">
              <div className="upcoming-icon-wrap" style={{ background: currentSeason.accentSoft, color: currentSeason.accent }}>
                {React.createElement(SEASON_ICONS[currentSeason.iconName], { size: 36, strokeWidth: 1.8 })}
              </div>
              <span className="upcoming-badge-pill" style={{ color: currentSeason.accent, borderColor: currentSeason.accentSoft }}>
                Próximamente
              </span>
              <h3 className="upcoming-title">
                Colección en Preparación
              </h3>
              <p className="upcoming-desc">
                Estamos preparando la nueva colección exclusiva de <strong>{currentSeason.name}</strong> con poleras temáticas, combos especiales, regalos personalizados y descuentos exclusivos.
              </p>

              <div className="upcoming-info-grid">
                <div className="upcoming-info-card">
                  <div className="upcoming-info-label">
                    <Calendar size={15} style={{ color: currentSeason.accent }} />
                    <span>Fecha del evento</span>
                  </div>
                  <strong className="upcoming-info-val">{currentSeason.eventDateLabel}</strong>
                </div>

                <div className="upcoming-info-card">
                  <div className="upcoming-info-label">
                    <Clock size={15} style={{ color: currentSeason.accent }} />
                    <span>Cuenta regresiva y promociones</span>
                  </div>
                  <span className="upcoming-info-sub">Se habilitarán 1 mes antes de la fecha oficial</span>
                </div>
              </div>

              <div className="upcoming-actions-row">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Hola ARTTMANIA, quisiera consultar sobre pedidos anticipados para la campaña de ' + currentSeason.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  <span>Consultar Pedidos Anticipados</span>
                </a>
                <Link
                  to={PATHS.catalog}
                  className="btn btn-secondary"
                >
                  <span>Ver Catálogo Oficial</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Cards Grid (mismo tamaño y formato de scroll vertical que Catálogo Oficial) */}
            <div
              id={`season-panel-${currentSeason.id}`}
              role="tabpanel"
              className="seasonal-cards-grid"
              key={activeSeasonId}
            >
          {visibleItems.map((item, index) => {
            const savings = isDiscountActive ? item.struckPrice - item.promoPrice : 0;
            const discountPercent = savings > 0 ? Math.round((savings / item.struckPrice) * 100) : 0;
            const currentPrice = isDiscountActive ? item.promoPrice : item.originalPrice;
            const isAdded = addedItems[item.id];

            return (
              <article
                key={item.id}
                className="seasonal-card"
                style={{ animationDelay: `${index * 45}ms` }}
              >
                {/* Moño navideño sutil */}
                {isChristmas && activeSeasonId === 'navidad' && (
                  <GiftBow size="md" position="top-right" style={{ top: '8px', right: '8px', zIndex: 3 }} />
                )}

                {/* 1. Foto del Producto (con auto-rotación y arrastre táctil/mouse para canguros) */}
                <div
                  className="seasonal-card-image-wrapper"
                  style={item.backImage ? { touchAction: 'pan-y', userSelect: 'none', cursor: draggingCardId === item.id ? 'grabbing' : 'grab' } : undefined}
                  onPointerDown={(e) => {
                    if (!item.backImage) return;
                    if (e.pointerType === 'mouse' && e.button !== 0) return;
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {}
                    setDraggingCardId(item.id);
                    dragStartXRef.current = e.clientX;
                    dragDistRef.current = 0;
                    setCardDragOffset(0);
                  }}
                  onPointerMove={(e) => {
                    if (draggingCardId !== item.id) return;
                    const delta = e.clientX - dragStartXRef.current;
                    dragDistRef.current = Math.abs(delta);
                    setCardDragOffset(delta);
                  }}
                  onPointerUp={(e) => {
                    if (draggingCardId !== item.id) return;
                    try {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    } catch {}
                    if (Math.abs(cardDragOffset) > 25) {
                      setSlideStepById((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
                    }
                    setDraggingCardId(null);
                    setCardDragOffset(0);
                  }}
                  onPointerCancel={(e) => {
                    if (draggingCardId !== item.id) return;
                    try {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    } catch {}
                    setDraggingCardId(null);
                    setCardDragOffset(0);
                  }}
                  onClick={(e) => {
                    if (dragDistRef.current > 8) {
                      e.preventDefault();
                      e.stopPropagation();
                      dragDistRef.current = 0;
                      return;
                    }
                    setDetailProduct(seasonalItemToProduct(item, isDiscountActive));
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setDetailProduct(seasonalItemToProduct(item, isDiscountActive));
                    }
                  }}
                  aria-label={`Ver detalles de ${item.name}`}
                >
                  <span className="seasonal-badge-pill">{item.badge}</span>
                  {savings > 0 && (
                    <span className="seasonal-savings-pill">
                      -{discountPercent}%
                    </span>
                  )}
                  {item.backImage ? (() => {
                    const step = slideStepById[item.id] || 0;
                    const isBack = step % 2 === 1;
                    const currentImg = isBack ? item.backImage : item.image;
                    const prevImg = isBack ? item.image : item.backImage;
                    const isDraggingThis = draggingCardId === item.id && cardDragOffset !== 0;

                    if (isDraggingThis) {
                      return (
                        <>
                          <img
                            src={currentImg}
                            alt={item.name}
                            className="seasonal-card-img"
                            draggable={false}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              transform: `translateX(${cardDragOffset}px)`,
                              transition: 'none'
                            }}
                          />
                          <img
                            src={prevImg}
                            alt={`${item.name} - Siguiente vista`}
                            className="seasonal-card-img"
                            draggable={false}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              transform:
                                cardDragOffset < 0
                                  ? `translateX(calc(100% + ${cardDragOffset}px))`
                                  : `translateX(calc(-100% + ${cardDragOffset}px))`,
                              transition: 'none'
                            }}
                          />
                        </>
                      );
                    }

                    return (
                      <>
                        {step > 0 && (
                          <img
                            key={`out-${step}`}
                            src={prevImg}
                            alt=""
                            aria-hidden="true"
                            className="seasonal-card-img dual-slide-out-left"
                            draggable={false}
                          />
                        )}
                        <img
                          key={`in-${step}`}
                          src={currentImg} {...imgSize(currentImg)}
                          alt={isBack ? `${item.name} - Vista Trasera` : item.name}
                          className={`seasonal-card-img ${step > 0 ? 'dual-slide-in-left' : ''}`}
                          loading="lazy"
                          draggable={false}
                        />
                      </>
                    );
                  })() : (
                    <img
                      src={item.image} {...imgSize(item.image)}
                      alt={item.name}
                      className="seasonal-card-img"
                      loading="lazy"
                      draggable={false}
                    />
                  )}
                  {item.backImage && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'rgba(8, 9, 9, 0.65)',
                        backdropFilter: 'blur(6px)',
                        padding: '5px 9px',
                        borderRadius: '999px',
                        pointerEvents: 'none',
                        zIndex: 4
                      }}
                    >
                      <span
                        style={{
                          width: (slideStepById[item.id] || 0) % 2 === 0 ? '16px' : '6px',
                          height: '6px',
                          borderRadius: '999px',
                          background: (slideStepById[item.id] || 0) % 2 === 0 ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)',
                          transition: 'all 250ms ease'
                        }}
                      />
                      <span
                        style={{
                          width: (slideStepById[item.id] || 0) % 2 === 1 ? '16px' : '6px',
                          height: '6px',
                          borderRadius: '999px',
                          background: (slideStepById[item.id] || 0) % 2 === 1 ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)',
                          transition: 'all 250ms ease'
                        }}
                      />
                    </div>
                  )}
                  <div className="seasonal-card-image-overlay">
                    <button
                      type="button"
                      className="btn-quick-view"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailProduct(seasonalItemToProduct(item, isDiscountActive));
                      }}
                    >
                      <Eye size={15} />
                      <span>Ver Detalles</span>
                    </button>
                  </div>
                </div>

                {/* Cuerpo minimalista: Tipo de trabajo, Precio, botón Comprar + Ver Detalles */}
                <div className="seasonal-card-content">
                  {/* 2. Nombre del producto */}
                  <h3 className="seasonal-card-title">
                    {item.name}
                  </h3>

                  {/* 3. Precio */}
                  <div className="seasonal-price-row">
                    <div className="seasonal-price-main">
                      <span className="seasonal-promo-price">Bs. {currentPrice}</span>
                      {savings > 0 && (
                        <span className="seasonal-original-price" aria-label={`Antes Bs. ${item.struckPrice}`}>Bs. {item.struckPrice}</span>
                      )}
                    </div>
                  </div>

                  {/* 4. Botón Comprar (principal) + Botón Ver Detalles (un poco más pequeño) */}
                  <div className="seasonal-actions-row-dual">
                    <button
                      type="button"
                      className={`btn-seasonal-buy ${isAdded ? 'added' : ''}`}
                      onClick={() => handleAddToCart(item)}
                      aria-label={`Comprar ${item.name}`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={15} strokeWidth={2.2} />
                          <span>¡Listo!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={15} strokeWidth={1.8} />
                          <span>Comprar</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn-seasonal-details-sm"
                      onClick={() => setDetailProduct(seasonalItemToProduct(item, isDiscountActive))}
                      aria-label={`Ver detalles de ${item.name}`}
                      title="Ver detalles del producto"
                    >
                      <Eye size={14} strokeWidth={1.8} />
                      <span>Ver Detalles</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

            {/* Botón de paginación progresiva igual al Catálogo Oficial */}
            {remainingCount > 0 && (
              <div className="catalog-load-more-row" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem', marginBottom: '2.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-load-more"
                  onClick={handleLoadMore}
                >
                  <span>Ver más productos ({remainingCount} restantes)</span>
                  <ChevronDown size={16} />
                </button>
              </div>
            )}
          </>
        )}

        {/* Modal de Detalle Completo para Productos de Temporada */}
        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
        />
      </div>
    </section>
  );
};
