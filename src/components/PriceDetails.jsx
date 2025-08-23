import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const PriceDetails = () => {
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);

  const totalPrice = cart?.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  const totalItems = cart?.reduce((items, item) => items + item.quantity, 0);
  const discount = 10;
  const deliveryCharges = 150;
  function handleCheckOut() {
    navigate("/payout");
  }
  return (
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
          onClick={handleCheckOut}
        >
          CONFIRM ORDER
        </button>
      </div>
    </div>
  );
};

export default PriceDetails;
