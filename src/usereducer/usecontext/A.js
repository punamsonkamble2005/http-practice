import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const A = () => {
  const { count, dispatch, increment, decrement, reset } =
    useContext(CounterContext);
  return (
    <div>
      <h3>count {count}</h3>
      <button onClick={() => dispatch(increment(5))}>increase count </button>
      <button onClick={() => dispatch(decrement(5))}>increase count </button>
      <button onClick={() => dispatch(reset())}>reset </button>
    </div>
  );
};

export default A;
