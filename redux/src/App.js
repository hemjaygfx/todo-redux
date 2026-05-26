import React from "react";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/Filter";

function App() {

  return (

    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "auto"
      }}
    >

      <h1>Redux Todo App ✅</h1>

      {/* Add task */}
      <AddTask />

      {/* Filter tasks */}
      <Filter />

      {/* Task list */}
      <ListTask />

    </div>
  );
}

export default App;