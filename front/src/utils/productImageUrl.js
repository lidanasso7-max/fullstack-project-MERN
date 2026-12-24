const productImageUrl = (apiUrl, image) => {
  if (!image) return "";
  if (/^(https?:|data:|blob:|\/)/i.test(image)) return image;
  return `${apiUrl}/images/${encodeURIComponent(image)}`;
};

export default productImageUrl;
