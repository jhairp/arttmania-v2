import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { createPortal } from 'react-dom';
import { imgSize } from '../../utils/imageSize';
import { X, ShoppingBag, MessageSquare, Plus, Minus, Sparkles } from 'lucide-react';
import { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { calculateDiscountedPrice, clampQuantity, describeLimits, describePricingNote, getLimits, stepQuantity } from '../../data/promotions';
import { buildDirectProductQuoteUrl } from '../../services/whatsapp';
import { useSeasonalTheme } from '../../hooks/useSeasonalTheme';
import { GiftBow } from '../seasonal/GiftBow';
import './ProductDetailModal.css';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { isChristmas } = useSeasonalTheme();
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedTechnique, setSelectedTechnique] = useState('');
  const [modalSlideStep, setModalSlideStep] = useState(0);
  const [isDraggingModalImg, setIsDraggingModalImg] = useState(false);
  const [modalDragOffset, setModalDragOffset] = useState(0);
  const modalDragStartRef = React.useRef(0);
  const [quantity, setQuantity] = useState(1);

  const hasMultipleImages = !!(product?.gallery && product.gallery.length > 1);
  const activeImageIndex = hasMultipleImages && product?.gallery ? modalSlideStep % product.gallery.length : 0;

  // Auto-rotación continua con efecto de arrastre hacia la izquierda en el modal
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (!hasMultipleImages || isDraggingModalImg || !product?.gallery || reducedMotion) return;
    const timer = setInterval(() => {
      setModalSlideStep((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [hasMultipleImages, isDraggingModalImg, product, reducedMotion]);

  // Sincronizar estado cuando se abre un nuevo producto
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || '');
      setSelectedTechnique(product.techniques[0] || '');
      setModalSlideStep(0);
      setIsDraggingModalImg(false);
      setModalDragOffset(0);
      setQuantity(getLimits(product).min);

      // Bloquear scroll del fondo para que el modal quede estático y centrado
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [product]);

  if (!product) return null;

  const wmSize = imgSize(hasMultipleImages ? product.gallery[activeImageIndex] : product.image);

  const { min: minQty, max: maxQty } = getLimits(product);
  const safeQty = clampQuantity(product, quantity);
  const pricing = calculateDiscountedPrice(product, safeQty, selectedTechnique);
  const beforeUnitPrice = product.before && calculateDiscountedPrice(product.before, safeQty, selectedTechnique).unitPrice;
  const isSmlGarment = product.sizes.includes('S') && product.sizes.includes('M') && product.sizes.includes('L');
  const pricingNote = describePricingNote(product);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      product: product,
      quantity: safeQty,
      selectedColor,
      selectedSize,
      selectedTechnique,
      unitPrice: pricing.unitPrice
    });
    onClose();
  };

  const handleWhatsAppQuote = () => {
    const quoteNote = `Talla/Medida: ${selectedSize}, Técnica: ${selectedTechnique}${selectedColor ? `, Color: ${selectedColor}` : ''}`;
    const url = buildDirectProductQuoteUrl(product.name, safeQty, `${selectedTechnique} (${quoteNote})`, product.id);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const modalNode = (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        {/* Moño navideño formal */}
        {isChristmas && <GiftBow size="lg" position="top-left" style={{ top: '12px', left: '16px' }} />}

        {/* Mobile handle indicator */}
        <div className="modal-mobile-handle" />

        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar ventana"
        >
          <X size={20} />
        </button>

        <div className="modal-scrollable-body">
          <div className="modal-grid">
            {/* Gallery Column: Escenario con auto-rotación y arrastre táctil/mouse sin botones */}
            <div
              className="modal-gallery-box"
              style={hasMultipleImages ? { touchAction: 'pan-y', userSelect: 'none', cursor: isDraggingModalImg ? 'grabbing' : 'grab' } : undefined}
              onPointerDown={(e) => {
                if (!hasMultipleImages) return;
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {}
                setIsDraggingModalImg(true);
                modalDragStartRef.current = e.clientX;
                setModalDragOffset(0);
              }}
              onPointerMove={(e) => {
                if (!isDraggingModalImg) return;
                setModalDragOffset(e.clientX - modalDragStartRef.current);
              }}
              onPointerUp={(e) => {
                if (!isDraggingModalImg || !product.gallery) return;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {}
                if (Math.abs(modalDragOffset) > 25) {
                  setModalSlideStep((prev) => prev + 1);
                }
                setIsDraggingModalImg(false);
                setModalDragOffset(0);
              }}
              onPointerCancel={(e) => {
                if (!isDraggingModalImg) return;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {}
                setIsDraggingModalImg(false);
                setModalDragOffset(0);
              }}
            >
              <div className="modal-gallery-halo" aria-hidden="true" />
              {hasMultipleImages && product.gallery ? (() => {
                const n = product.gallery.length;
                const currentImg = product.gallery[modalSlideStep % n];
                const prevImg = product.gallery[(modalSlideStep - 1 + n) % n];

                if (isDraggingModalImg && modalDragOffset !== 0) {
                  return (
                    <>
                      <img
                        src={currentImg}
                        alt={product.name}
                        className="modal-main-img"
                        draggable={false}
                        style={{
                          transform: `translateX(${modalDragOffset}px)`,
                          transition: 'none'
                        }}
                      />
                      <img
                        src={prevImg}
                        alt={`${product.name} - Siguiente vista`}
                        className="modal-main-img"
                        draggable={false}
                        style={{
                          position: 'absolute',
                          transform:
                            modalDragOffset < 0
                              ? `translateX(calc(100% + ${modalDragOffset}px))`
                              : `translateX(calc(-100% + ${modalDragOffset}px))`,
                          transition: 'none'
                        }}
                      />
                    </>
                  );
                }

                return (
                  <>
                    {modalSlideStep > 0 && (
                      <img
                        key={`modal-out-${modalSlideStep}`}
                        src={prevImg}
                        alt=""
                        aria-hidden="true"
                        className="modal-main-img dual-slide-out-left"
                        draggable={false}
                      />
                    )}
                    <img
                      key={`modal-in-${modalSlideStep}`}
                      src={currentImg}
                      alt={product.name}
                      className={`modal-main-img ${modalSlideStep > 0 ? 'dual-slide-in-left' : ''}`}
                      draggable={false}
                    />
                  </>
                );
              })() : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="modal-main-img"
                  draggable={false}
                />
              )}
              <span
                className="modal-watermark"
                aria-hidden="true"
                style={{ '--wm-ratio': wmSize.width && wmSize.height ? wmSize.width / wmSize.height : 1 } as React.CSSProperties}
              />
              {hasMultipleImages ? (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: '14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(10, 11, 13, 0.72)',
                    backdropFilter: 'blur(6px)',
                    padding: '6px 11px',
                    borderRadius: '999px',
                    pointerEvents: 'none',
                    zIndex: 5
                  }}
                >
                  {product.gallery.map((imgUrl, idx) => {
                    const isSelected = activeImageIndex === idx;
                    return (
                      <span
                        key={imgUrl}
                        style={{
                          width: isSelected ? '18px' : '7px',
                          height: '7px',
                          borderRadius: '999px',
                          background: isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.38)',
                          transition: 'all 250ms ease'
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="modal-gallery-badge">
                  <Sparkles size={12} color="#F5B800" />
                  <span>Acabado Profesional</span>
                </div>
              )}
            </div>

            {/* Info & Configurations Column */}
            <div className="modal-info-col">
              <span className="product-category-label">{product.categoryName}</span>
              <h2 className="modal-product-title">{product.name}</h2>
              <p className="modal-product-desc">
                {product.fullDescription}
              </p>

              {/* Price Box with volume discount indication */}
              <div className="modal-price-box">
                <div>
                  <span className="modal-price-val">{pricing.unitPrice} Bs.</span>
                  {beforeUnitPrice != null && beforeUnitPrice > pricing.unitPrice && (
                    <span className="modal-price-before" aria-label={`Antes ${beforeUnitPrice} Bs.`}>{beforeUnitPrice} Bs.</span>
                  )}
                  <span className="product-price-unit">/ {product.unit}</span>
                  {pricing.discountPercent > 0 && (
                    <span className="modal-discount-tag">
                      ¡Promo aplicada! (Ahorras {pricing.savings} Bs.)
                    </span>
                  )}
                  {pricingNote && (
                    <div style={{ fontSize: '0.76rem', color: '#D4AF37', fontWeight: 600, marginTop: '0.35rem' }}>
                      {pricingNote}
                    </div>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                    Total Estimado:
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F1F1F1' }}>
                    {pricing.total} Bs.
                  </span>
                </div>
              </div>

              {/* Color Selection - Ocultado temporalmente por solicitud del usuario */}
              {/*
              {product.colors && product.colors.length > 0 && (
                <div className="modal-config-group">
                  <div className="modal-section-label">Color: <span style={{ color: '#F1F1F1' }}>{selectedColor}</span></div>
                  <div className="modal-options-row">
                    {product.colors.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`modal-option-btn ${selectedColor === c.name ? 'selected' : ''}`}
                        onClick={() => setSelectedColor(c.name)}
                      >
                        <span
                          style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: c.hex,
                            display: 'inline-block'
                          }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              */}

              {/* Size / Dimension Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="modal-config-group">
                  <div className="modal-section-label">Talla o Medida:</div>
                  <div className="modal-options-row">
                    {product.sizes.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`modal-option-btn ${selectedSize === s ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {isSmlGarment && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
                      * Se manejan tallas <strong>S, M y L</strong>. Arriba de eso (XL, XXL, XXXL) se debe consultar por WhatsApp para cotizar.
                    </div>
                  )}
                </div>
              )}

              {/* Technique Selection */}
              {product.techniques && product.techniques.length > 0 && (
                <div className="modal-config-group">
                  <div className="modal-section-label">Técnica de Personalización:</div>
                  <div className="modal-options-row">
                    {product.techniques.map((t, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`modal-option-btn ${selectedTechnique === t ? 'selected' : ''}`}
                        onClick={() => setSelectedTechnique(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="modal-config-group">
                <div className="modal-section-label">
                  Cantidad ({describeLimits(product)}):
                </div>
                <div className="modal-qty-control">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity(stepQuantity(product, quantity, -1))}
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min={minQty}
                    max={maxQty}
                    step={getLimits(product).step}
                    value={quantity}
                    onChange={(e) => {
                      // se deja escribir libremente; al salir del campo se ajusta a lo permitido
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? 0 : Math.min(maxQty, Math.max(0, val)));
                    }}
                    onBlur={() => setQuantity(safeQty)}
                    className="qty-input"
                    aria-label="Cantidad de productos"
                  />
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity(stepQuantity(product, quantity, 1))}
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Actions Bar */}
        <div className="modal-sticky-actions">
          <button
            type="button"
            className="btn btn-primary btn-modal-add"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={18} />
            <span>Agregar al Carrito ({pricing.total} Bs.)</span>
          </button>

          <button
            type="button"
            className="btn btn-whatsapp btn-modal-quote"
            onClick={handleWhatsAppQuote}
          >
            <MessageSquare size={18} />
            <span>Cotizar WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalNode, document.body)
    : null;
};
