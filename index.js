const store = require("./app/store");
const pizzaActions = require("./features/pizza/pizzaSlice").pizzaActions;
const { burgerActions } = require("./features/burger/burgerSlice");
const { fetchProducts } = require("./features/products/productSlice");

console.log("Initial State:", store.getState());

const unsubscribe = store.subscribe(() => {
  console.log("Updated State:", store.getState());
});

// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(pizzaActions.pizza_order());
// store.dispatch(burgerActions.burger_order());
store.dispatch(fetchProducts()).then(() => {
  console.log("Final state after updation: ", store.getState());
});

unsubscribe();
