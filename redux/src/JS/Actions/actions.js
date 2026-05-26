// Action types
export const ADD_TASK = "ADD_TASK";
export const TOGGLE_TASK = "TOGGLE_TASK";
export const EDIT_TASK = "EDIT_TASK";
export const SET_FILTER = "SET_FILTER";

// Add new task
export const addTask = (task) => {
  return {
    type: ADD_TASK,
    payload: task
  };
};

// Toggle task status
export const toggleTask = (id) => {
  return {
    type: TOGGLE_TASK,
    payload: id
  };
};

// Edit task description
export const editTask = (id, description) => {
  return {
    type: EDIT_TASK,
    payload: { id, description }
  };
};

// Filter tasks
export const setFilter = (filter) => {
  return {
    type: SET_FILTER,
    payload: filter
  };
};