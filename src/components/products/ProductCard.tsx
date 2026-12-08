import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { imgSize } from '../../utils/imageSize';
import { ShoppingBag, Eye, Check } from 'lucide-react';
import { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useSeasonalTheme } from '../../hooks/useSeasonalTheme';
import { GiftBow } from '../seasonal/GiftBow';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { isChristmas } = useSeasonalTheme();
  const { addItem, setIsCartOpen } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Auto-rotación y gestos para productos con múltiples imágenes (idéntico al catálogo navideño)
  const hasMultipleImages = Boolean(product.gallery && product.gallery.length > 1);
  const images = hasMultipleImages ? product.gallery! : [product.image];
  const numImages = images.length;

  const [slideStep, setSlideStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartXRef = useRef(0);
  const dragDistRef = useRef(0);

  const reducedMotion = useReducedMotion();
  // Cambio automático continuo cada 3 segundos (se desactiva con prefers-reduced-motion)
  useEffect(() => {
    if (!hasMultipleImages || isHovered || isDragging || reducedMotion) return;

    const timer = setInterval(() => {
      setSlideStep((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, [hasMultipleImages, isHovered, isDragging, reducedMotion]);

  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      productId: product.id,
      product: product,
      quantity: product.minQuantity || 1,
      selectedColor: product.colors[0]?.name,
      selectedSize: product.sizes[0],
      selectedTechnique: product.techniques[0],
      unitPrice: product.price
    });
    setIsCartOpen(true);

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenDetails(product);
  };

  return (
    <article
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isChristmas && <GiftBow size="md" position="top-right" style={{ top: '8px', right: '8px', zIndex: 3 }} />}

      {/* 1. Foto del Producto (al tocar abre modal de detalle / soporta arrastre y auto-rotación) */}
      <div
        className={`product-image-box ${!imageLoaded ? 'skeleton-loading' : ''}`}
        onPointerDown={(e) => {
          if (!hasMultipleImages) return;
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {}
          setIsDragging(true);
          dragStartXRef.current = e.clientX;
          dragDistRef.current = 0;
          setDragOffset(0);
        }}
        onPointerMove={(e) => {
          if (!isDragging || !hasMultipleImages) return;
          const delta = e.clientX - dragStartXRef.current;
          dragDistRef.current = Math.abs(delta);
          setDragOffset(delta);
        }}
        onPointerUp={(e) => {
          if (!isDragging || !hasMultipleImages) return;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {}
          if (Math.abs(dragOffset) > 25) {
            if (dragOffset < 0) {
              setSlideStep((prev) => prev + 1);
            } else {
              setSlideStep((prev) => (prev - 1 + numImages) % numImages);
            }
          }
          setIsDragging(false);
          setDragOffset(0);
        }}
        onPointerCancel={(e) => {
          if (!isDragging || !hasMultipleImages) return;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {}
          setIsDragging(false);
          setDragOffset(0);
        }}
        onClick={() => {
          if (dragDistRef.current > 8) {
            dragDistRef.current = 0;
            return;
          }
          onOpenDetails(product);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetails(product);
          }
        }}
        aria-label={`Ver detalles de ${product.name}`}
      >
        {hasMultipleImages ? (() => {
          const step = slideStep;
          const currentImg = images[step % numImages];
          const prevImg = images[(step - 1 + numImages) % numImages];
          const nextImg = dragOffset < 0
            ? images[(step + 1) % numImages]
            : images[(step - 1 + numImages) % numImages];

          if (isDragging && dragOffset !== 0) {
            return (
              <>
                <img
                  src={currentImg}
                  alt={product.name}
                  className="product-image loaded"
                  draggable={false}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transform: `translateX(${dragOffset}px)`,
                    transition: 'none'
                  }}
                />
                <img
                  src={nextImg}
                  alt={`${product.name} - Vista siguiente`}
                  className="product-image loaded"
                  draggable={false}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transform: dragOffset < 0
                      ? `translateX(calc(100% + ${dragOffset}px))`
                      : `translateX(calc(-100% + ${dragOffset}px))`,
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
                  className="product-image loaded dual-slide-out-left"
                  draggable={false}
                />
              )}
              <img
                key={`in-${step}`}
                src={currentImg} {...imgSize(currentImg)}
                alt={product.name}
                className={`product-image loaded ${step > 0 ? 'dual-slide-in-left' : ''}`}
                loading="lazy"
                draggable={false}
                onLoad={() => setImageLoaded(true)}
              />
            </>
          );
        })() : (
          <img
            src={product.image} {...imgSize(product.image)}
            alt={product.name}
            className={`product-image ${imageLoaded ? 'loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            // Con HTML pre-renderizado la imagen puede cargar antes de hidratar y perder onLoad
            ref={(el) => { if (el?.complete && el.naturalWidth > 0) setImageLoaded(true); }}
            draggable={false}
          />
        )}

        {/* Indicador de puntos (dots) para productos con múltiples imágenes */}
        {hasMultipleImages && (
          <div className="product-gallery-dots" aria-hidden="true">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`product-gallery-dot ${(slideStep % numImages) === idx ? 'active' : ''}`}
              />
            ))}
          </div>
        )}

        {product.badge && (
          <div className="product-badge-pill">
            <span>{product.badge}</span>
          </div>
        )}

        <div className="product-quick-view-overlay">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleDetailsClick}
          >
            <Eye size={15} />
            <span>Ver Detalles</span>
          </button>
        </div>
      </div>

      {/* Cuerpo minimalista: Tipo de trabajo, Precio, botón Comprar + Ver Detalles */}
      <div className="product-card-body">
        {/* 2. Nombre del producto */}
        <h3 className="product-card-title">
          {product.name}
        </h3>

        {/* 3. Precio */}
        <div className="product-price-row">
          <div className="product-price-group">
            <span className="product-price-amount">Bs. {product.price}</span>
          </div>
        </div>

        {/* 4. Botón Comprar (principal) + Botón Ver Detalles (un poco más pequeño) */}
        <div className="product-actions-grid">
          <button
            type="button"
            className={`btn-product-add ${isAdded ? 'added' : ''}`}
            onClick={handleBuyClick}
            aria-label={`Comprar ${product.name}`}
          >
            {isAdded ? (
              <>
                <Check size={15} strokeWidth={2.2} />
                <span className="btn-label">¡Listo!</span>
              </>
            ) : (
              <>
                <ShoppingBag size={15} strokeWidth={1.8} />
                <span className="btn-label">Comprar</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="btn-product-details-sm"
            onClick={handleDetailsClick}
            aria-label={`Ver detalles de ${product.name}`}
            title="Ver detalles del producto"
          >
            <Eye size={14} strokeWidth={1.8} />
            <span className="btn-label">Ver Detalles</span>
          </button>
        </div>
      </div>
    </article>
  );
};
