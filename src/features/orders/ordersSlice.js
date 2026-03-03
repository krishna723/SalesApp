import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import orderService from "../../appwrite/orderService";

/* =========================
   Async Thunks
========================= */

// 🔹 Create Order
export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (orderData, thunkAPI) => {
    try {
      return await orderService.createOrder(orderData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 🔹 Fetch Orders
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (params, thunkAPI) => {
    try {
      const hasPaginationParams =
        params && (params.page || params.limit || params.status);

      if (!hasPaginationParams) {
        const response = await orderService.getOrders();
        return {
          documents: response.documents,
          total: response.total ?? response.documents.length,
          page: 1,
          limit: response.documents.length || 10,
          status: "all",
        };
      }

      const { page = 1, limit = 10, status = "all" } = params;
      const response = await orderService.getOrdersPaginated({ page, limit, status });
      return {
        documents: response.documents,
        total: response.total,
        page,
        limit,
        status,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 🔹 Update Order
export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async ({ id, data }, thunkAPI) => {
    try {
      return await orderService.updateOrder(id, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 🔹 Delete Order
export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (id, thunkAPI) => {
    try {
      await orderService.deleteOrder(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/* =========================
   Slice
========================= */

const initialState = {
  orders: [],
  totalOrders: 0,
  currentPage: 1,
  pageSize: 10,
  statusFilter: "all",
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // ================= FETCH =================
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.documents;
        state.totalOrders = action.payload.total;
        state.currentPage = action.payload.page;
        state.pageSize = action.payload.limit;
        state.statusFilter = action.payload.status;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= CREATE =================
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orders.unshift(action.payload);
        state.totalOrders += 1;
      })

      // ================= UPDATE =================
      .addCase(updateOrder.fulfilled, (state, action) => {
        const index = state.orders.findIndex(
          (order) => order.$id === action.payload.$id
        );
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      })

      // ================= DELETE =================
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter(
          (order) => order.$id !== action.payload
        );
        state.totalOrders = Math.max(0, state.totalOrders - 1);
      });
  },
});

export default ordersSlice.reducer;
