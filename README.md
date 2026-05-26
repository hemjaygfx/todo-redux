# Redux Todo App

A simple todo application built with React and Redux. It supports adding tasks, toggling completion, editing task text, and filtering the list by status.

## Features

- Add new tasks from a single input field.
- Mark tasks as done or not done.
- Edit task descriptions inline.
- Filter the task list by `All`, `Done`, or `Not Done`.
- Uses a Redux store for shared application state.

## Tech Stack

- React
- Redux
- React Redux
- Create React App

## Project Structure

```text
redux/
  public/
  src/
    App.js
    components/
      AddTask.jsx
      Filter.jsx
      ListTask.jsx
      Task.jsx
    JS/
      Actions/
      Reducers/
      Store/
```

## Getting Started

This project lives inside the `redux/` folder.

### Prerequisites

- Node.js 16 or newer
- npm

### Install Dependencies

```bash
cd redux
npm install
```

### Run the App

```bash
npm start
```

Open http://localhost:3000 in your browser.

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

## Usage

1. Type a task in the input field and click Add Task.
2. Use the checkbox to toggle completion.
3. Click Edit to modify a task title, then Save.
4. Use the filter buttons to switch between task views.

## State Model

The Redux store keeps two pieces of state:

- `tasks`: the list of todo items
- `filter`: the active list filter

## Notes

- The app starts with a few sample tasks in the Redux reducer.
- Styling is intentionally minimal and implemented inline in the components.
