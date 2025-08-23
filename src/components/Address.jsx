import React, { useState } from "react";
import {
  SET_ADDRESS,
  SET_DELIVERY_ADDRESS,
} from "../redux/slices/AddressSlice";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuid } from "uuid";
import { useNavigate } from "react-router-dom";
const Address = () => {
  const navigate = useNavigate();
  const [isAddressClicked, setIsAddressClicked] = useState(false);
  const dispatch = useDispatch();
  const { address } = useSelector((state) => state.address);
  console.log("address from redux", address);
  const [addressData, setAddressData] = useState({
    name: "",
    phoneNumber: "",
    address: "",
    landmark: "",
  });
  console.log(address);

  function handleShowAddress(e) {
    e.preventDefault();
    dispatch(
      SET_ADDRESS({
        address: { ...addressData, id: uuid(), isSelected: false },
      })
    );
    setIsAddressClicked(!isAddressClicked);
  }

  function handleAdress(e) {
    const { name, value } = e.target;
    setAddressData({ ...addressData, [name]: value });
  }
  function handleSelectedAddress(id) {
    console.log("selected address", id);
    dispatch(SET_DELIVERY_ADDRESS({ id }));
  }
  function handlePayout() {
    const isSelectedAddress = [...address].find((add) => add.isSelected);
    console.log("selcted address before placing order", isSelectedAddress);
    if (isSelectedAddress) {
      navigate("/confirm-order");
    } else {
      alert("Please select a default address");
    }
  }
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-center text-2xl">Manage Address</h1>
      <div className="flex gap-5 justify-center">
        <button
          onClick={() => setIsAddressClicked(!isAddressClicked)}
          className="bg-red-400 border border-red-400 px-4 py-1 rounded-sm text-white text-md hover:bg-red-300"
        >
          Add New Address &nbsp; +
        </button>
        <button
          className="border border-red-400 px-4 py-1 rounded-sm text-md text-red-400 hover:bg-red-400 hover:text-white"
          onClick={handlePayout}
        >
          Proceed to Checkout
        </button>
      </div>
      {isAddressClicked && (
        <form
          className="flex flex-col gap-5 border w-[400px] h-[300px] m-auto p-5 rounded-sm"
          onSubmit={handleShowAddress}
        >
          <input
            type="text"
            placeholder="Name"
            name="name"
            className="outline-none border border-gray-400 px-2 py-1 rounded-md"
            required
            onChange={handleAdress}
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="phone number"
            className="outline-none border border-gray-400 px-2 py-1 rounded-md"
            required
            onChange={handleAdress}
          />
          <textarea
            type="text"
            name="address"
            placeholder="Address"
            className="outline-none border border-gray-400 px-2 py-1 rounded-md"
            required
            onChange={handleAdress}
          />
          <input
            type="text"
            name="landmark"
            placeholder="Lankmark"
            className="outline-none border border-gray-400 px-2 py-1 rounded-md"
            required
            onChange={handleAdress}
          />
          <button className="bg-red-400 border border-red-400 px-4 py-0.5 rounded-sm text-white text-md hover:bg-red-300">
            Add Address
          </button>
        </form>
      )}
      <div className="flex flex-col m-auto gap-5">
        {address?.length > 0 &&
          address.map((a) => (
            <div
              className="border flex flex-col w-[600px] h-[100px] px-5 pt-1 border-gray-400"
              key={a.id}
            >
              <div className="flex gap-4 ml-1 mt-1">
                <input
                  type="radio"
                  name="address"
                  onChange={() => handleSelectedAddress(a.id)}
                  checked={a.isSelected}
                  value={a}
                />
                <p>Name {a.name}</p>
                <p>|</p>
                <p>Ph No: {a.phoneNumber}</p>
              </div>
              <div className="border border-gray-400 w-[99%] m-auto"></div>
              <div className="flex flex-col gap-2">
                <p>Address {a.address}</p>
                <p>Landmark {a.landmark}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Address;
