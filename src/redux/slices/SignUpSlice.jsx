import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  email: null,
  loading: false,
  error: null,
};

const SignUpSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    SIGNUP_REQUEST: (state) => {
      state.loading = true;
      state.error = null;
    },
    SIGNUP_SUCCESS: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.email = action.payload.email;
    },
    SIGNUP_FAILURE: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { SIGNUP_FAILURE, SIGNUP_SUCCESS, SIGNUP_REQUEST } =
  SignUpSlice.actions;
export default SignUpSlice.reducer;
