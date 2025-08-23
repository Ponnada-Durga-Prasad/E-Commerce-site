import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  error: null,
  loading: false,
  products: [],
  status: "idle",
};

const ProductsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    PRODUCTS_FETCHING_REQUEST: (state) => {
      return {
        ...state,
        error: null,
        status: "busy",
        loading: true,
      };
    },
    PRODUCTS_FETCHING_SUCCESS: (state, action) => {
      console.log(action);
      return {
        ...state,
        error: null,
        status: "idle",
        loading: false,
        products: action.payload.products.map((item) => {
          return { ...item, isExistinList: false };
        }),
      };
    },
  },
});

export const { PRODUCTS_FETCHING_REQUEST, PRODUCTS_FETCHING_SUCCESS } =
  ProductsSlice.actions;
export default ProductsSlice.reducer;
