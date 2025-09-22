import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userAuth: {
    phone: "",
    email: "",
    password: "",
  },
  users: [],
  userDetails: {},
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      if (!action.payload) return;
      const { phone, email, password } = action.payload;
      state.userAuth.email = email;
      state.userAuth.password = password;
      state.userAuth.phone = phone;
    },
    logout: (state) => {
      state.userAuth.email = '';
      state.userAuth.password = '';
      state.userAuth.phone = '';
    },
    setUsers: (state, action) => {
      console.log(action?.payload);
      state.users = action.payload;
    },
    setUserDetails: (state, action) => {
      if (!action.payload) return;
      state.userDetails = action.payload;
    },
  },
});

export const { login, setUserDetails, setUsers,logout } = authSlice.actions;
export default authSlice.reducer;
