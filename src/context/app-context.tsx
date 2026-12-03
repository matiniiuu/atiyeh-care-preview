"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { DEMO_SUBSCRIBERS, type SubscriberProfile } from "@/data/insurance";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  productId: string;
  quantity: number;
  variantLabel?: string;
  variantImage?: string;
}

interface AppContextValue {
  subscriber: SubscriberProfile | null;
  isHydrated: boolean;
  login: (username: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (
    productId: string,
    qty?: number,
    variantLabel?: string,
    variantImage?: string
  ) => void;
  updateCartQty: (productId: string, qty: number, variantLabel?: string) => void;
  removeFromCart: (productId: string, variantLabel?: string) => void;
  clearCart: () => void;
  phoneModalOpen: boolean;
  phoneModalContext: string | null;
  openPhoneReferral: (contextLabel?: string) => void;
  closePhoneReferral: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  getCartItemsDetailed: () => Array<{
    product: Product;
    quantity: number;
    variantLabel?: string;
    variantImage?: string;
  }>;
}

const AppContext = createContext<AppContextValue | null>(null);

const SUBSCRIBER_STORAGE_KEY = "glowella_subscriber_v1";
const CART_STORAGE_KEY = "glowella_cart_v1";
const emptySubscribe = () => () => {};

function readInitialSubscriber(): SubscriberProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const savedUsername = window.localStorage.getItem(SUBSCRIBER_STORAGE_KEY);
    return savedUsername
      ? DEMO_SUBSCRIBERS.find((u) => u.username === savedUsername) ?? null
      : null;
  } catch {
    return null;
  }
}

function readInitialCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];
    const parsed = JSON.parse(savedCart);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.productId === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0 &&
        PRODUCTS.some((p) => p.id === item.productId)
    );
  } catch {
    return [];
  }
}

function sameItem(a: CartItem, productId: string, variantLabel?: string) {
  return a.productId === productId && (a.variantLabel ?? "") === (variantLabel ?? "");
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [subscriber, setSubscriber] = useState<SubscriberProfile | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [phoneModalContext, setPhoneModalContext] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedSub = readInitialSubscriber();
      if (savedSub) setSubscriber(savedSub);
      const savedCart = readInitialCart();
      if (savedCart.length > 0) setCart(savedCart);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (subscriber) {
        window.localStorage.setItem(SUBSCRIBER_STORAGE_KEY, subscriber.username);
      } else {
        window.localStorage.removeItem(SUBSCRIBER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [subscriber, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, isHydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const login = useCallback(
    (username: string, password: string) => {
      const cleanUser = username.trim().toLowerCase();
      const matched = DEMO_SUBSCRIBERS.find(
        (item) => item.username.toLowerCase() === cleanUser && item.password === password.trim()
      );
      if (!matched) {
        return {
          ok: false,
          error: "نام کاربری یا رمز عبور اشتباه است. لطفاً اطلاعات نمونه را بررسی کنید.",
        };
      }
      setSubscriber(matched);
      showToast(`خوش آمدید، ${matched.fullName}`);
      return { ok: true };
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setSubscriber(null);
    showToast("از میز کار مشترکین خارج شدید.");
  }, [showToast]);

  const addToCart = useCallback(
    (productId: string, qty = 1, variantLabel?: string, variantImage?: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const defaultVariant = product.colorVariants?.[0];
      const finalLabel = variantLabel ?? defaultVariant?.name;
      const finalImage = variantImage ?? defaultVariant?.image;

      setCart((prev) => {
        const existing = prev.find((i) => sameItem(i, productId, finalLabel));
        if (existing) {
          return prev.map((i) =>
            sameItem(i, productId, finalLabel) ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          { productId, quantity: qty, variantLabel: finalLabel, variantImage: finalImage },
        ];
      });
      showToast(
        finalLabel
          ? `«${product.name}» (${finalLabel}) به سبد خرید اضافه شد.`
          : `«${product.name}» به سبد خرید اضافه شد.`
      );
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, qty: number, variantLabel?: string) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => !sameItem(i, productId, variantLabel)));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (sameItem(i, productId, variantLabel) ? { ...i, quantity: qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((productId: string, variantLabel?: string) => {
    setCart((prev) => prev.filter((i) => !sameItem(i, productId, variantLabel)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const openPhoneReferral = useCallback((contextLabel?: string) => {
    setPhoneModalContext(contextLabel ?? null);
    setPhoneModalOpen(true);
  }, []);

  const closePhoneReferral = useCallback(() => {
    setPhoneModalOpen(false);
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const getCartItemsDetailed = useCallback(() => {
    const result: Array<{
      product: Product;
      quantity: number;
      variantLabel?: string;
      variantImage?: string;
    }> = [];
    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (product) {
        result.push({
          product,
          quantity: item.quantity,
          variantLabel: item.variantLabel,
          variantImage: item.variantImage,
        });
      }
    }
    return result;
  }, [cart]);

  const value = useMemo<AppContextValue>(
    () => ({
      subscriber,
      isHydrated,
      login,
      logout,
      cart,
      cartCount,
      cartOpen,
      setCartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      phoneModalOpen,
      phoneModalContext,
      openPhoneReferral,
      closePhoneReferral,
      toastMessage,
      showToast,
      getCartItemsDetailed,
    }),
    [
      subscriber,
      isHydrated,
      login,
      logout,
      cart,
      cartCount,
      cartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      phoneModalOpen,
      phoneModalContext,
      openPhoneReferral,
      closePhoneReferral,
      toastMessage,
      showToast,
      getCartItemsDetailed,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#5A246E]/35 bg-[#31153D] px-4 py-3 text-sm font-medium text-white shadow-lg animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <span className="size-2 rounded-full bg-[#C29B61]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
