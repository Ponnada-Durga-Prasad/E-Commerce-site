export const getProductsByPrice = (products, range) => {
  return range === "100"
    ? products
    : products.filter((item) => item.price <= Number(range));
};

// category products => full => 75 range now cp = 75
