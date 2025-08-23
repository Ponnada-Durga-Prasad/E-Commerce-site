import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Cart from "./pages/Cart";
import WishList from "./pages/WishList";
import AuthLogin from "./pages/AuthLogin";
import AuthSignUp from "./pages/AuthSignUp";
import AddressPage from "./pages/AddressPage";
import ConfirmOrder from "./pages/ConfirmOrder";
import Payment from "./pages/Payment";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/login" element={<AuthLogin />} />
        <Route path="/auth/signup" element={<AuthSignUp />} />
        <Route path="/address" element={<AddressPage />} />
        <Route path="/confirm-order" element={<ConfirmOrder />} />
        <Route path="/payout" element={<Payment />} />
      </Routes>
    </>
  );
}

export default App;
