import { createSlice } from "@reduxjs/toolkit";

const storedUser = localStorage.getItem("salesUser");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  status:false,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.status=true;
      state.loading = false;
      state.error = null;
      localStorage.setItem("salesUser", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.status=false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem("salesUser");
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
  
});

export const { login, logout,setLoading,setError } = authSlice.actions;
export default authSlice.reducer;