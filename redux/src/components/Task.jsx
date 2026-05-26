import React, { useState } from "react";

import {
  useDispatch
} from "react-redux";

import {
  toggleTask,
  editTask
} from "../JS/Actions/actions";

function Task({ task }) {

  const dispatch = useDispatch();

  // Local state for editing
  const [isEditing, setIsEditing] =
    useState(false);

  const [newDescription, setNewDescription] =
    useState(task.description);

  // Save edited task
  const handleSave = () => {

    dispatch(
      editTask(task.id, newDescription)
    );

    setIsEditing(false);
  };

  return (

    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "5px"
      }}
    >

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() =>
          dispatch(toggleTask(task.id))
        }
      />

      {/* Edit mode */}
      {isEditing ? (

        <>
          <input
            type="text"
            value={newDescription}
            onChange={(e) =>
              setNewDescription(e.target.value)
            }
          />

          <button onClick={handleSave}>
            Save
          </button>
        </>

      ) : (

        <>
          <span
            style={{
              marginLeft: "10px",
              textDecoration:
                task.isDone
                  ? "line-through"
                  : "none"
            }}
          >
            {task.description}
          </span>

          <button
            onClick={() =>
              setIsEditing(true)
            }
            style={{
              marginLeft: "15px"
            }}
          >
            Edit
          </button>
        </>
      )}

    </div>
  );
}

export default Task;