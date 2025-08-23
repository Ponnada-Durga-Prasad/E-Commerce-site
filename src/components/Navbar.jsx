import { useState } from "react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.png";
import { LOGOUT } from "../redux/slices/AuthSlice";
const Navbar = () => {
  const { cart } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.wishlist);
  const { token } = useSelector((state) => state.auth);
  const [isLoginVisible, setIsLoginVisible] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const goToCart = () => {
    navigate("/cart");
  };
  const handleLogin = () => {
    if (token.access_token) {
      dispatch(LOGOUT());
      navigate("/login");
      console.log("this is access token present");
    } else {
      navigate("/login");
      console.log("access token abasent");
    }
  };
  return (
    <header className="flex bg-amber-200 text-slate-900 py-4 px-5 sticky top-0 z-50">
      <div className="flex gap-2">
        <img src={logo} alt="Your choice logo" className="w-[50px]" />
        <h1
          onClick={() => navigate("/")}
          className="text-5xl hover:cursor-pointer"
        >
          Your Choice
        </h1>
      </div>
      <nav className="flex gap-8 ml-auto">
        <button
          className="hover:cursor-pointer text-3xl"
          onClick={() => navigate("/wishlist")}
        >
          {wishlist?.length > 0 ? (
            <div className="relative">
              <FavoriteBorderOutlinedIcon />
              <p className="absolute top-1 -right-1 text-[12px] text-slate-50 border border-red-500 rounded-full bg-red-500 w-[15px] h-[15px]">
                {wishlist.length}
              </p>
            </div>
          ) : (
            <FavoriteBorderOutlinedIcon />
          )}
        </button>
        <button onClick={goToCart} className="hover:cursor-pointer text-3xl">
          {cart?.length > 0 ? (
            <div className="relative">
              <ShoppingCartOutlinedIcon />
              <p className="absolute top-1 -right-1 text-[12px] text-slate-50 border border-red-500 rounded-full bg-red-500 w-[15px] h-[15px]">
                {cart.length}
              </p>
            </div>
          ) : (
            <ShoppingCartOutlinedIcon />
          )}
        </button>
        <div
          className="relative top-3 "
          onClick={() => setIsLoginVisible(!isLoginVisible)}
        >
          <button className="hover:cursor-pointer">
            <AccountCircleOutlinedIcon />
          </button>
          {isLoginVisible && (
            <div className="absolute bg-gray-200 -bottom-3 right-1 p-1 rounded-lg">
              <button className="hover:cursor-pointer" onClick={handleLogin}>
                {token.access_token ? "LogOut" : "LogIn"}
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
