import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { ADD_TO_CART } from "../redux/slices/CartSlice";
import {
  ADD_TO_WISHLIST,
  REMOVE_FROM_WISHLIST,
} from "../redux/slices/WishListSlice";
import { useDispatch, useSelector } from "react-redux";
import { findProductInCart } from "../utils/findProductInCart";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import { useNavigate } from "react-router-dom";
import { findProductInWishList } from "../utils/findProductinWishList";
const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.wishlist);
  const { token } = useSelector((state) => state.auth);
  const isItemExistsinWishList = findProductInWishList(wishlist, product.id);
  const isItemExists = findProductInCart(cart, product.id);
  const dispatch = useDispatch();
  const handleClick = () => {
    if (token.access_token) {
      if (!isItemExistsinWishList) {
        // add to wishlist
        dispatch(ADD_TO_WISHLIST({ product }));
      } else {
        // remove from watchlist
        dispatch(REMOVE_FROM_WISHLIST({ id: product.id }));
      }
    } else {
      navigate("/login");
    }
    console.log(product);
  };

  const addToCart = (product) => {
    if (token.access_token) {
      if (!isItemExists) {
        localStorage.setItem("cart", JSON.stringify([...cart, product]));
        dispatch(ADD_TO_CART(product));
      } else {
        navigate("/cart");
      }
    } else {
      navigate("/login");
    }
  };
  // console.log("cart data", cart);

  return (
    <div className="w-[250px] bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-100 m-3 mt-5">
      {/* Product Image */}
      <div className="overflow-hidden rounded-t-2xl relative">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-48 object-cover rounded-t-2xl transition-transform duration-500 ease-in-out hover:scale-110"
        />
        <button onClick={handleClick}>
          {/* wishListStyle === "absolute top-2 right-3 hover:cursor-pointer" */}
          {!isItemExistsinWishList ? (
            <FavoriteBorderOutlinedIcon className="absolute top-2 right-3 hover:cursor-pointer" />
          ) : (
            <FavoriteIcon className="absolute top-2 right-3 hover:cursor-pointer text-orange-600" />
          )}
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

export default ProductCard;
