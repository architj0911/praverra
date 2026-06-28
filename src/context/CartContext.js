"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  // Fetch or sync user profile
  const fetchUserProfile = async (supabaseUser) => {
    try {
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", supabaseUser.id)
        .single();
      
      if (profile) {
        setUser({
          id: profile.id,
          email: profile.email,
          phone: profile.phone_number || "",
          name: profile.full_name || "",
          avatarUrl: profile.avatar_url || ""
        });
      } else {
        setUser({
          id: supabaseUser.id,
          email: supabaseUser.email,
          phone: supabaseUser.user_metadata?.phone_number || "",
          name: supabaseUser.user_metadata?.full_name || "",
          avatarUrl: supabaseUser.user_metadata?.avatar_url || ""
        });
      }
    } catch (e) {
      console.error("Failed to fetch profiles from Supabase:", e);
      setUser({
        id: supabaseUser.id,
        email: supabaseUser.email,
        phone: "",
        name: ""
      });
    }
  };

  // Sync Supabase auth changes to user context
  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user);
      } else {
        setUser(null);
      }
    });

    // Listen for auth events
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        fetchUserProfile(session.user);
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Sync state on load
  useEffect(() => {
    const savedCart = localStorage.getItem("praverra_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart:", e);
      }
    }
  }, []);

  // Save cart changes
  const saveCartToStorage = (newCart) => {
    setCart(newCart);
    localStorage.setItem("praverra_cart", JSON.stringify(newCart));
  };

  const addToCart = (product, finish, quantity = 1) => {
    const currentCart = [...cart];
    const existingIndex = currentCart.findIndex(
      (item) => item.product.id === product.id && item.finish === finish
    );

    if (existingIndex > -1) {
      currentCart[existingIndex].quantity += quantity;
    } else {
      currentCart.push({
        product,
        finish,
        quantity,
      });
    }
    saveCartToStorage(currentCart);
  };

  const removeFromCart = (productId, finish) => {
    const currentCart = cart.filter(
      (item) => !(item.product.id === productId && item.finish === finish)
    );
    saveCartToStorage(currentCart);
  };

  const updateQuantity = (productId, finish, qty) => {
    if (qty <= 0) {
      removeFromCart(productId, finish);
      return;
    }
    const currentCart = cart.map((item) => {
      if (item.product.id === productId && item.finish === finish) {
        return { ...item, quantity: qty };
      }
      return item;
    });
    saveCartToStorage(currentCart);
  };

  const clearCart = () => {
    saveCartToStorage([]);
  };

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem("praverra_user");
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        user,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        login,
        logout,
        cartTotalCount,
        cartTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
