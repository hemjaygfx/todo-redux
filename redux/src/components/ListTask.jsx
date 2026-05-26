import React from "react";

import { useSelector } from "react-redux";

import Task from "./Task";

function ListTask() {

  // Access Redux state
  const tasks =
    useSelector((state) => state.tasks);

  const filter =
    useSelector((state) => state.filter);

  // Filter logic
  const filteredTasks = tasks.filter((task) => {

    if (filter === "DONE")
      return task.isDone;

    if (filter === "NOT_DONE")
      return !task.isDone;

    return true;
  });

  return (

    <div>

      {/* Render tasks */}
      {filteredTasks.map((task) => (

        <Task
          key={task.id}
          task={task}
        />

      ))}

    </div>
  );
}

export default ListTask;