import React, { useState } from "react";

import { useDispatch } from "react-redux";

import { addTask } from "../JS/Actions/actions";

function AddTask() {

  // Input state
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  // Add task function
  const handleAdd = () => {

    if (description.trim() === "") return;

    const newTask = {
      id: Date.now(),
      description,
      isDone: false
    };

    dispatch(addTask(newTask));

    setDescription("");
  };

  return (

    <div style={{ marginBottom: "20px" }}>

      <input
        type="text"
        placeholder="Enter task..."
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      <button
        onClick={handleAdd}
        style={{
          padding: "10px",
          marginLeft: "10px"
        }}
      >
        Add Task
      </button>

    </div>
  );
}

export default AddTask;