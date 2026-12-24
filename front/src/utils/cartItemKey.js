const VARIANT_SEPARATOR = "::";

export const createCartItemKey = (productId, { color = "", size = "" } = {}) =>
  color || size
    ? `${productId}${VARIANT_SEPARATOR}${color}${VARIANT_SEPARATOR}${size}`
    : String(productId);

export const parseCartItemKey = (key) => {
  const [productId, color = "", size = ""] = String(key).split(VARIANT_SEPARATOR);
  return { productId, color, size };
};
