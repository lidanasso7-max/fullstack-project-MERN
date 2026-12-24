export const productColors = ["Red", "Blue", "Green", "Black", "White"];
export const productSizes = ["S", "M", "L", "XL"];

export const createCartItemKey = (productId, color = "", size = "") =>
  color || size ? `${productId}::${color}::${size}` : String(productId);

export const isValidVariant = (color, size) =>
  (color === "" || productColors.includes(color)) &&
  (size === "" || productSizes.includes(size));
