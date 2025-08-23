import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  address: [],
};

const AddressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    SET_ADDRESS: (state, action) => {
      state.address.push(action.payload.address);
    },
    SET_DELIVERY_ADDRESS: (state, action) => {
      state.address = state.address.map((add) =>
        add.id === action.payload.id
          ? { ...add, isSelected: true }
          : { ...add, isSelected: false }
      );
    },
    REMOVE_DEFAULT_ADDRESS: (state) => {
      state.address = state.address.map((addr) =>
        addr.isSelected ? { ...addr, isSelected: false } : addr
      );
    },
  },
});

export const { SET_ADDRESS, SET_DELIVERY_ADDRESS, REMOVE_DEFAULT_ADDRESS } =
  AddressSlice.actions;

export default AddressSlice.reducer;
