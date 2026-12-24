import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, findCatalogProduct, toProduct } from '../data/products';
import { SEASONAL_ITEMS, isSeasonCountdownActive, seasonalItemToProduct } from '../data/seasonal';
import { calculateDiscountedPrice, clampQuantity, getLimits } from '../data/promotions';

export interface CartItem {
  id: string; // unique item uuid (product.id + variants hash)
  productId: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  selectedTechnique?: string;
  customText?: string;
  customDesignPreview?: string; // base64 preview if user uploaded a file
  unitPrice: number;
  totalPrice: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id' | 'totalPrice'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'art_mania_cart_v1';

// Al cargar el carrito guardado, se actualizan precios y límites con el catálogo vigente
// (así un cliente que vuelve no ve precios viejos si cambiaste algo en el administrador).
const refreshCartItem = (item: CartItem): CartItem => {
  if (!item.product) return item;
  const seasonal = SEASONAL_ITEMS.find((i) => i.id === item.productId);
  const fresh = findCatalogProduct(item.productId);
  let product: Product;
  if (seasonal) product = seasonalItemToProduct(seasonal, isSeasonCountdownActive(seasonal.seasonId));
  else if (fresh) product = toProduct(fresh);
  else return item;
  // La etiqueta puede llevar el precio, ej. "Logo Mediano (38 Bs.)": si cambió, se empareja por el nombre
  const name = (t?: string) => t?.split(' (')[0];
  const saved = item.selectedTechnique;
  const selectedTechnique =
    product.techniques.find((t) => t === saved) ?? product.techniques.find((t) => name(t) === name(saved)) ?? saved;
  const quantity = clampQuantity(product, item.quantity);
  const { unitPrice, total } = calculateDiscountedPrice(product, quantity, selectedTechnique);
  return { ...item, product, quantity, selectedTechnique, unitPrice, totalPrice: total };
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // El carrito se lee de localStorage después del montaje para que el HTML
  // pre-renderizado (carrito vacío) coincida con el primer render del cliente.
  const [items, setItems] = useState<CartItem[]>([]);
  const [storageLoaded, setStorageLoaded] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (Array.isArray(parsed) && parsed.length) setItems(parsed.map(refreshCartItem));
    } catch {
      // Carrito corrupto o storage no disponible: se empieza vacío
    }
    setStorageLoaded(true);
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Si falla por cuota de localStorage (ej. imagen base64 pesada del personalizador), guardar sin el preview pesado
      try {
        const lightweightItems = items.map(({ customDesignPreview, ...rest }) => rest);
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lightweightItems));
      } catch (innerErr) {
        console.warn('LocalStorage error writing cart:', innerErr || e);
      }
    }
  }, [items, storageLoaded]);

  const addItem = (item: Omit<CartItem, 'id' | 'totalPrice'>) => {
    const safeInputQty = clampQuantity(item.product, Math.floor(Number(item.quantity)));
    const variantId = `${item.productId}_${item.selectedColor || ''}_${item.selectedSize || ''}_${item.selectedTechnique || ''}_${item.customText || ''}`;
    
    setItems(prev => {
      const existingIndex = prev.findIndex(i => i.id === variantId);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = clampQuantity(item.product, updated[existingIndex].quantity + safeInputQty);
        const { unitPrice, total } = calculateDiscountedPrice(
          item.product,
          newQty,
          updated[existingIndex].selectedTechnique
        );
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          unitPrice,
          totalPrice: total
        };
        return updated;
      } else {
        const { unitPrice, total } = calculateDiscountedPrice(
          item.product,
          safeInputQty,
          item.selectedTechnique
        );
        return [
          ...prev,
          {
            ...item,
            quantity: safeInputQty,
            id: variantId,
            unitPrice,
            totalPrice: total
          }
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          // cada clic suma o resta un "paso" (múltiplo) según las reglas del producto
          const newQty = clampQuantity(item.product, item.quantity + delta * getLimits(item.product).step);
          const { unitPrice, total } = calculateDiscountedPrice(
            item.product,
            newQty,
            item.selectedTechnique
          );
          return {
            ...item,
            quantity: newQty,
            unitPrice,
            totalPrice: total
          };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = items.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
