import { createStore } from "redux";

import reducer from "../Reducers/reducer";

// Create Redux store
const store = createStore(reducer);

export default store;