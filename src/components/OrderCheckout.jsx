import React from "react";
import { useSelector } from "react-redux";
import PriceDetails from "./PriceDetails";

const OrderCheckout = () => {
  const { address } = useSelector((state) => state.address);
  const deliveryAddress = [...address].find((a) => a.isSelected);

  return (
    <div className="px-6 py-6">
      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Confirm Order
      </h2>

      <div className="flex gap-10 flex-wrap">
        {/* Delivery Address Card */}
        <div
          className="w-[600px] border rounded-2xl shadow-md bg-white p-5 flex flex-col gap-3"
          key={deliveryAddress.id}
        >
          {/* Header (Name + Phone) */}
          <div className="flex items-center gap-3">
            <input
              type="radio"
              name="address"
              defaultChecked
              className="accent-orange-500 w-5 h-5"
            />
            <span className="font-medium text-lg text-gray-700">
              {deliveryAddress.name}
            </span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-600">
              Ph: {deliveryAddress.phoneNumber}
            </span>
          </div>

          <div className="border-t border-gray-200 my-2"></div>

          {/* Address Details */}
          <div className="flex flex-col text-gray-600 text-sm gap-1">
            <p>
              <span className="font-medium">Address:</span>{" "}
              {deliveryAddress.address}
            </p>
            <p>
              <span className="font-medium">Landmark:</span>{" "}
              {deliveryAddress.landmark}
            </p>
          </div>
        </div>

        {/* Price Details Section */}
        <div className="flex-1">
          <PriceDetails />
        </div>
      </div>
    </div>
  );
};

export default OrderCheckout;
