
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// Redux imports
import { Provider } from "react-redux";
import store from "./JS/Store/store";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(

  // Make Redux store available globally
  <Provider store={store}>
    <App />
  </Provider>
);