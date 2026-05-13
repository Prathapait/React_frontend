import {
  createSlice,
  createAsyncThunk,
} from '@reduxjs/toolkit';

import API from '../services/api';


// ================= REGISTER =================

export const registerUser =
  createAsyncThunk(
    'auth/registerUser',

    async (formData, thunkAPI) => {
      try {
        const response = await API.post(
          '/users/register',
          formData,
        );

        return response.data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data,
        );
      }
    },
  );


// ================= LOGIN =================

export const loginUser =
  createAsyncThunk(
    'auth/loginUser',

    async (formData, thunkAPI) => {
      try {
        const response = await API.post(
          '/users/login',
          formData,
        );

        localStorage.setItem(
          'token',
          response.data.access_token,
        );

        localStorage.setItem(
          'role',
          response.data.user.roleId.role,
        );

        return response.data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data,
        );
      }
    },
  );


// ================= SLICE =================

const authSlice = createSlice({
  name: 'auth',

  initialState: {
    user: null,

    token:
      localStorage.getItem('token') || null,

    loading: false,

    error: null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;

      state.token = null;

      localStorage.removeItem('token');

      localStorage.removeItem('role');
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER
      .addCase(
        registerUser.pending,
        (state) => {
          state.loading = true;
        },
      )

      .addCase(
        registerUser.fulfilled,
        (state) => {
          state.loading = false;
        },
      )

      .addCase(
        registerUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        },
      )

      // LOGIN
      .addCase(
        loginUser.pending,
        (state) => {
          state.loading = true;
        },
      )

      .addCase(
        loginUser.fulfilled,
        (state, action) => {
          state.loading = false;

          state.token =
            action.payload.access_token;

          state.user =
            action.payload.user;
        },
      )

      .addCase(
        loginUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        },
      );
  },
});

export const { logout } =
  authSlice.actions;

export default authSlice.reducer;