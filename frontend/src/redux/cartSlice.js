import { createSlice } from '@reduxjs/toolkit';

const getCartStorageKey = (userId) => (userId ? `cartItems_${userId}` : 'cartItems_guest');

const getStoredUserId = () => {
  try {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) return null;
    const parsed = JSON.parse(userInfo);
    return parsed?._id || null;
  } catch {
    return null;
  }
};

const loadCartFromStorage = (userId) => {
  try {
    const raw = localStorage.getItem(getCartStorageKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (userId, cartItems) => {
  localStorage.setItem(getCartStorageKey(userId), JSON.stringify(cartItems));
};

const initialUserId = getStoredUserId();

const initialState = {
  userId: initialUserId,
  cartItems: loadCartFromStorage(initialUserId),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartUser: (state, action) => {
      const nextUserId = action.payload || null;
      state.userId = nextUserId;
      state.cartItems = loadCartFromStorage(nextUserId);
    },
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x.productId === item.productId);
      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x.productId === existItem.productId ? item : x
        );
      } else {
        state.cartItems.push(item);
      }
      saveCartToStorage(state.userId, state.cartItems);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x.productId !== action.payload);
      saveCartToStorage(state.userId, state.cartItems);
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem(getCartStorageKey(state.userId));
    }
  },
});

export const { setCartUser, addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
