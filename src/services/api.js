export const getCategories = async () => {
  const response = await fetch('https://api.mercadolibre.com/sites/MLB/categories');
  const data = await response.json();
  return data;
};

export const searchByCategory = async (category) => {
  const response = await fetch(`https://api.mercadolibre.com/sites/MLB/search?category=${category}`);
  const data = await response.json();
  return data;
};

export const getProductsFromCategoryAndQuery = async (categoryId, query) => {
  const response = await fetch(`https://api.mercadolibre.com/sites/MLB/search?category=${categoryId}&q=${query}`);
  const data = await response.json();
  return data;
};

// Não chame essa função na tela do carrinho de compras hein
export const getProductById = async (productId) => {
  const response = await fetch(`https://api.mercadolibre.com/items/${productId}`);
  const data = await response.json();
  return data;
};

export const listProductsByQuery = async (query) => {
  const response = await fetch(`https://api.mercadolibre.com/sites/MLB/search?q=${query}`);
  const data = await response.json();
  return data;
};
