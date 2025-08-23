export const findProductInWishList = (wishlist, id) => {
  return (
    wishlist?.length > 0 &&
    wishlist.some((item) => item.id === id && item.isExistinList)
  );
};
