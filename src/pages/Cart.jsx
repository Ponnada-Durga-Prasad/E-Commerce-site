import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import HorizontalProductCard from "../components/HorizontalProductCard";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
const Cart = () => {
  const { cart } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const totalPrice = cart?.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  const totalItems = cart?.reduce((items, item) => items + item.quantity, 0);
  const discount = 10;
  const deliveryCharges = 150;

  return (
    <>
      <Navbar />
      {token.access_token ? (
        <main className="flex flex-col gap-10 mt-3">
          <p className="text-center text-3xl text-fuchsia-900 w-full">
            My Cart
          </p>
          <div className="flex gap-10 justify-center">
            <div className="flex flex-col gap-3">
              {cart?.length > 0 ? (
                cart.map((item) => (
                  <HorizontalProductCard key={item.id} product={item} />
                ))
              ) : (
                <p>Cart is Empty</p>
              )}
            </div>
            {cart?.length > 0 && (
              <div className="w-[350px] h-[280px] border p-3 flex flex-col gap-3 rounded-sm">
                <p className="text-xl font-medium">Price Details:</p>
                <div className="w-[320px] bg-gray-400 h-[0.5%]"></div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <p>Price({totalItems} items)</p>
                    <p>Rs. {totalPrice}</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Discount</p>
                    <p>- {discount}</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Delivery Charges:</p>
                    <p>Rs. {deliveryCharges}</p>
                  </div>
                </div>
                <div className="w-[320px] bg-gray-400 h-[1px]"></div>

                <div className="flex justify-between">
                  <p>Total Amount</p>
                  <p>{totalPrice - discount + deliveryCharges}</p>
                </div>
                <div className="w-[320px] bg-gray-400 h-[1px]"></div>

                <div>
                  <button
                    className="flex items-center justify-center gap-2 bg-red-400 text-white font-medium py-1 px-2 rounded-sm shadow-md hover:shadow-lg mt-3 hover:bg-orange-300 w-[95%] m-auto hover:cursor-pointer"
                    onClick={() => navigate("/address")}
                  >
                    PLACE ORDER
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      ) : (
        <div className="flex flex-col gap-2 mt-10 ml-130">
          <p className="text-2xl">Please Login first</p>
          <p
            className="text-2xl text-orange-400 underline hover:cursor-pointer"
            onClick={() => navigate("/login")}
          >
            click here to login
          </p>
        </div>
      )}
    </>
  );
};

export default Cart;
