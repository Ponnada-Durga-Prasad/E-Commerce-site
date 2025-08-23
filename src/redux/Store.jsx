import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from "../redux/slices/ProductSlice";
import CartSlice from "../redux/slices/CartSlice";
import WishListSlice from "../redux/slices/WishListSlice";
import CategorySlice from "../redux/slices/CategorySlice";
import AuthSlice from "../redux/slices/AuthSlice";
import SignUpSlice from "../redux/slices/SignUpSlice";
import AddressSlice from "../redux/slices/AddressSlice";
const store = configureStore({
  reducer: {
    products: ProductsSlice,
    cart: CartSlice,
    wishlist: WishListSlice,
    categories: CategorySlice,
    auth: AuthSlice,
    signup: SignUpSlice,
    address: AddressSlice,
  },
});
console.log("redux store data", store.getState());
export default store;
