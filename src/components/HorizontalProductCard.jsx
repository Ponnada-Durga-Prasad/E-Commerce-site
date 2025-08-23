import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  REMOVE_FROM_CART,
} from "../redux/slices/CartSlice";
import { findProductInWishList } from "../utils/findProductinWishList";
import { ADD_TO_WISHLIST } from "../redux/slices/WishListSlice";
const HorizontalProductCard = ({ product }) => {
  const { wishlist } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();
  console.log(product);
  function increaseQuantity(id) {
    dispatch(INCREASE_QUANTITY({ id }));
  }
  function decreaseQuantity(id) {
    dispatch(DECREASE_QUANTITY({ id }));
  }
  function removeFromCart(id) {
    dispatch(REMOVE_FROM_CART({ id }));
  }
  function moveProductToWishList(product) {
    dispatch(REMOVE_FROM_CART({ id: product.id }));
    !findProductInWishList(wishlist, product.id) &&
      dispatch(ADD_TO_WISHLIST({ product }));
  }
  return (
    <div className="flex h-[150px] border border-slate-500 rounded-md hover:shadow-gray-500 w-[500px] gap-4">
      <div>
        <img
          src={product.images[0]}
          className="h-[150px] w-[150px] rounded-md"
        />
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <p>{product.title}</p>
          <p>Rs. {product.price}</p>
        </div>
        <div className="flex gap-4">
          <p>Quantity:</p>
          <button
            disabled={product.quantity === 1}
            className="flex items-center justify-center border border-gray-300 rounded-full w-[20px] h-[20px] p-1 hover:cursor-pointer"
            onClick={() => decreaseQuantity(product.id)}
          >
            -
          </button>

          <p className="flex items-center justify-center border border-gray-500 rounded-full w-[22px] h-[22px] p-1">
            {product.quantity}
          </p>
          <button
            className="flex items-center justify-center border border-gray-300 rounded-full w-[20px] h-[20px] p-1 hover:cursor-pointer"
            onClick={() => increaseQuantity(product.id)}
          >
            +
          </button>
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center justify-center gap-2 bg-orange-400 text-white font-medium py-1 px-2 rounded-lg shadow-md hover:shadow-lg mt-3 hover:bg-orange-300 hover:cursor-pointer"
            onClick={() => removeFromCart(product.id)}
          >
            Remove From Cart
          </button>
          <button
            className="flex items-center justify-center gap-2 text-orange-400 border border-orange-400 font-medium py-1 px-2 rounded-lg shadow-md hover:shadow-gray-500 mt-3 hover:bg-orange-300 hover:text-white hover:cursor-pointer"
            onClick={() => moveProductToWishList(product)}
          >
            Move to WishList
          </button>
        </div>
      </div>
    </div>
  );
};

export default HorizontalProductCard;
