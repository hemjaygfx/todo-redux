import React from "react";

import {
  useDispatch
} from "react-redux";

import {
  setFilter
} from "../JS/Actions/actions";

function Filter() {

  const dispatch = useDispatch();

  return (

    <div style={{ marginBottom: "20px" }}>

      <button
        onClick={() =>
          dispatch(setFilter("ALL"))
        }
      >
        All
      </button>

      <button
        onClick={() =>
          dispatch(setFilter("DONE"))
        }
      >
        Done
      </button>

      <button
        onClick={() =>
          dispatch(setFilter("NOT_DONE"))
        }
      >
        Not Done
      </button>

    </div>
  );
}

export default Filter;