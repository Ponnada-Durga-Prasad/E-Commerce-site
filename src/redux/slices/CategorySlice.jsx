import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categoryProducts: [],
  filteredProducts: [],
  selectedCategory: "all",
  categories: [],
};

const CategorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    CATEGORY_FETCHING_SUCCESS: (state, action) => {
      console.log("before data in categories", state.categories);

      state.categories = action.payload.categories;
    },
    SET_SELECTED_CATEGORY: (state, action) => {
      state.selectedCategory = action.payload.category;
    },
    SET_CATEGORY_PRODUCTS: (state, action) => {
      state.categoryProducts = action.payload.categoryProducts;
      state.filteredProducts = action.payload.categoryProducts;
    },
    FILTER_BY_PRICE: (state, action) => {
      const { minPrice, maxPrice } = action.payload;
      state.filteredProducts = state.categoryProducts.filter(
        (item) => item.price >= minPrice && item.price <= maxPrice
      );
    },
    SET_CLEARED_PRODUCTS: (state) => {
      state.filteredProducts = state.categoryProducts;
    },
  },
});

export const {
  CATEGORY_FETCHING_SUCCESS,
  SET_SELECTED_CATEGORY,
  SET_CATEGORY_PRODUCTS,
  FILTER_BY_PRICE,
  SET_CLEARED_PRODUCTS,
} = CategorySlice.actions;
export default CategorySlice.reducer;
