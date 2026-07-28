const createSlice = require("@reduxjs/toolkit").createSlice;
const { burgerActions } = require("../burger/burgerSlice");

const initialState = {
  pizzaBase: 1000,
};

/**
 * Unlike redux, it can't listen and ignore the burger's action
 * In order to achieve that sale example in RTK we can do:
 *
 * @reducer: if the action is supposed to be handled by one reducer, then use 'reducer'
 *
 * @extraReducer: if the action is supposed to be handled by more than one reducers, then use 'extraReducer'
 */

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    pizza_order: (state) => {
      state.pizzaBase--;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(burgerActions.burger_order, (state) => {
      state.pizzaBase--;
    });
  },
});

module.exports = pizzaSlice.reducer; // Default export
module.exports.pizzaActions = pizzaSlice.actions; // Named export
