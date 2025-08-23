import React from "react";
import { ADD_TO_CART } from "../redux/slices/CartSlice";
import { useSelector, useDispatch } from "react-redux";
import { findProductInCart } from "../utils/findProductInCart";
import { useNavigate } from "react-router-dom";
import { REMOVE_FROM_WISHLIST } from "../redux/slices/WishListSlice";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import CloseIcon from "@mui/icons-material/Close";
const WishListCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);
  const isItemExists = findProductInCart(cart, product.id);
  const removeFromWishlist = (id) => {
    dispatch(REMOVE_FROM_WISHLIST({ id }));
  };
  const addToCart = (product) => {
    if (!isItemExists) {
      dispatch(ADD_TO_CART(product));
    } else {
      navigate("/cart");
    }
  };
  return (
    <div className="w-[250px] bg-white border border-gray-200 rounded-lg shadow-md">
      {/* Product Image */}
      <div className="overflow-hidden rounded-t-lg relative">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-48 object-cover rounded-t-lg "
        />
        <button
          className="absolute top-2 right-2 border border-gray-400 flex items-center justify-center rounded-full p-1 bg-gray-100 hover:cursor-pointer"
          onClick={() => removeFromWishlist(product.id)}
        >
          <CloseIcon />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-between p-4 h-[160px]">
        <div>
          <p className="text-lg font-semibold text-gray-800 truncate">
            {product.title}
          </p>
          <p className="text-md text-gray-600 mt-1">₹{product.price}</p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 to-red-500 text-white font-medium py-2 px-4 rounded-xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out mt-3"
        >
          {!isItemExists ? (
            <div>
              <ShoppingCartOutlinedIcon fontSize="small" />
              <span>Add To Cart</span>
            </div>
          ) : (
            <div>
              <ShoppingCartCheckoutIcon fontSize="small" />
              <span>Go to cart</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default WishListCard;
