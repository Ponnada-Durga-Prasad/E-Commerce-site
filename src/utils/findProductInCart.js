export const findProductInCart = (cart, id) => {
  return cart?.length > 0 && cart.find((item) => item.id === id);
};
