// src/utils/bookingCart.js
// Stores selected services before booking (like a cart)

const STORAGE_KEY = "bookingCart";

export function getBookingCart() {
  const str = localStorage.getItem(STORAGE_KEY);
  if (!str) {
    localStorage.setItem(STORAGE_KEY, "[]");
    return [];
  }
  try {
    const cart = JSON.parse(str);
    return Array.isArray(cart) ? cart : [];
  } catch {
    localStorage.setItem(STORAGE_KEY, "[]");
    return [];
  }
}

export function addToBookingCart(service, qty) {
  if (!service) return;

  const cart = getBookingCart();

  const serviceId = service.serviceId || service.id || service._id;
  if (!serviceId) {
    console.error("Service must have serviceId");
    return;
  }

  const existingIndex = cart.findIndex(
    (item) => item?.service?.serviceId === serviceId
  );

  const normalizedService = {
    serviceId,
    name: service.name,
    fee: Number(service.fee ?? 0),
    labelledFee: Number(service.labelledFee ?? 0),
    category: service.category || "General",
    provider: service.provider || "",
    durationMinutes: Number(service.durationMinutes ?? 30),
    images: service.images || [],
    image: service.image || service.images?.[0] || "",
  };

  if (existingIndex === -1) {
    if (qty <= 0) return;
    cart.push({ service: normalizedService, qty });
  } else {
    const newQty = Number(cart[existingIndex].qty || 0) + Number(qty || 0);
    if (newQty <= 0) cart.splice(existingIndex, 1);
    else cart[existingIndex].qty = newQty;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function clearBookingCart() {
  localStorage.setItem(STORAGE_KEY, "[]");
}

export function getBookingCartTotal(cart = []) {
  return (cart || []).reduce((sum, item) => {
    const fee = Number(item?.service?.fee ?? 0);
    const qty = Number(item?.qty ?? 0);
    return sum + fee * qty;
  }, 0);
}

/* Backward-compatible exports (so old code still works) */
export const getCart = getBookingCart;
export const addToCart = addToBookingCart;
export const getCartTotal = getBookingCartTotal;