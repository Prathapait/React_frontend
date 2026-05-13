import {
  createSlice,
  createAsyncThunk,
} from '@reduxjs/toolkit';

import API from '../services/api';

// ================= FETCH PRODUCTS =================

export const fetchProducts =
  createAsyncThunk(
    'product/fetchProducts',

    async (
      {
        search = '',
        sort = '',
        page = 1,
        limit = 10,
      },
      thunkAPI,
    ) => {
      try {
        const response =
          await API.get(
            `/products/filter?name=${search}&sort=${sort}&page=${page}&limit=${limit}`,
          );

        console.log(
          'FETCH RESPONSE:',
          response.data,
        );

        // RETURN ONLY PRODUCTS ARRAY
        return response.data.data;
      } catch (error) {
        console.log(error);

        return thunkAPI.rejectWithValue(
          error.response?.data ||
            'Something went wrong',
        );
      }
    },
  );

// ================= CREATE PRODUCT =================

export const createProduct =
  createAsyncThunk(
    'product/createProduct',

    async (formData, thunkAPI) => {
      try {
        const response =
          await API.post(
            '/products',
            formData,
            {
              headers: {
                'Content-Type':
                  'multipart/form-data',
              },
            },
          );

        console.log(
          'CREATE PRODUCT RESPONSE:',
          response.data,
        );

        return response.data.data;
      } catch (error) {
        console.log(error);

        return thunkAPI.rejectWithValue(
          error.response?.data,
        );
      }
    },
  );

// ================= DELETE PRODUCT =================

export const deleteProduct =
  createAsyncThunk(
    'product/deleteProduct',

    async (
      productName,
      thunkAPI,
    ) => {
      try {
        await API.delete(
          `/products/${productName}`,
        );

        return productName;
      } catch (error) {
        console.log(error);

        return thunkAPI.rejectWithValue(
          error.response?.data,
        );
      }
    },
  );

// ================= PRODUCT SLICE =================

const productSlice = createSlice({
  name: 'product',

  initialState: {
    products: [],

    loading: false,

    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // ================= FETCH PRODUCTS =================

      .addCase(
        fetchProducts.pending,
        (state) => {
          state.loading = true;
        },
      )

      .addCase(
        fetchProducts.fulfilled,
        (state, action) => {
          state.loading = false;

          state.products =
            action.payload || [];
        },
      )

      .addCase(
        fetchProducts.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        },
      )

      // ================= CREATE PRODUCT =================

      .addCase(
        createProduct.pending,
        (state) => {
          state.loading = true;
        },
      )

      .addCase(
        createProduct.fulfilled,
        (state, action) => {
          state.loading = false;

          if (action.payload) {
            state.products.unshift(
              action.payload,
            );
          }
        },
      )

      .addCase(
        createProduct.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        },
      )

      // ================= DELETE PRODUCT =================

      .addCase(
        deleteProduct.pending,
        (state) => {
          state.loading = true;
        },
      )

      .addCase(
        deleteProduct.fulfilled,
        (state, action) => {
          state.loading = false;

          state.products =
            state.products.filter(
              (product) =>
                product.productName !==
                action.payload,
            );
        },
      )

      .addCase(
        deleteProduct.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        },
      );
  },
});

export default productSlice.reducer;