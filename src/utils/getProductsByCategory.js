export const getProductsByCategory = (products, category) => {
  return category === "all"
    ? products
    : products.filter(
        (item) => item.category.name.toLowerCase() === category.toLowerCase()
      );
};
