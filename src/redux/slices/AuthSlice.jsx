import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  password: "",
  token: {
    access_token: localStorage.getItem("token") || "",
    refresh_token: "",
  },
};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    EMAIL: (state, action) => {
      state.email = action.payload.email;
    },
    PASSWORD: (state, action) => {
      state.password = action.payload.password;
    },
    TOKEN: (state, action) => {
      state.token = action.payload.token;
      console.log(state.token);
    },
    LOGOUT: (state) => {
      (state.email = ""), (state.password = ""), (state.token = "");
    },
  },
});

export const { EMAIL, PASSWORD, TOKEN, LOGOUT } = AuthSlice.actions;
export default AuthSlice.reducer;
