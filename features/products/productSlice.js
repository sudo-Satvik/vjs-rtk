const axios = require("axios");
const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

const initialState = {
  loading: false,
  products: [],
  error: false,
};

const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data.map((productData) => productData.title);
});

const productSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

module.exports = productSlice.reducer;
module.exports.fetchProducts = fetchProducts;
