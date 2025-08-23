import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  wishlist: [],
};

const WishListSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    ADD_TO_WISHLIST: (state, action) => {
      state.wishlist.push({ ...action.payload.product, isExistinList: true });
    },
    REMOVE_FROM_WISHLIST: (state, action) => {
      state.wishlist = state.wishlist.filter(
        (product) =>
          product.id !== action.payload.id && product.isExistinList === true
      );
    },
  },
});
export const { ADD_TO_WISHLIST, REMOVE_FROM_WISHLIST } = WishListSlice.actions;

export default WishListSlice.reducer;
