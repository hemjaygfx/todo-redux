import {
  ADD_TASK,
  TOGGLE_TASK,
  EDIT_TASK,
  SET_FILTER
} from "../Actions/actions";

// Initial state
const initialState = {
  tasks: [
    {
      id: 1,
      description: "Learn Redux",
      isDone: false
    },
    {
      id: 2,
      description: "Build Todo App",
      isDone: true
    },
    {
      id: 3,
      description: "Master React",
      isDone: false
    },
    {
      id: 4,
      description: "Build Movie APP with React",
      isDone: true
    },
    {
      id: 5,
      description: "Build E-commerce APP with React",
      isDone: false
    }
  ],

  filter: "ALL"
};

function reducer(state = initialState, action) {

  switch (action.type) {

    // Add new task
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    // Toggle task completion
    case TOGGLE_TASK:
      return {
        ...state,

        tasks: state.tasks.map((task) =>

          task.id === action.payload
            ? { ...task, isDone: !task.isDone }
            : task
        )
      };

    // Edit task description
    case EDIT_TASK:
      return {
        ...state,

        tasks: state.tasks.map((task) =>

          task.id === action.payload.id
            ? {
                ...task,
                description: action.payload.description
              }
            : task
        )
      };

    // Set filter
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };

    default:
      return state;
  }
}

export default reducer;