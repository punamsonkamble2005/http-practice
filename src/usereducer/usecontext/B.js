import React, { useContext } from "react";
import { CounterContext } from "./CounterContext";

const B = () => {
  const { count, dispatch, increment, decrement, reset } =
    useContext(CounterContext);
  return (
    <div>
      <h3>count {count}</h3>
      <button onClick={() => dispatch(increment())}>increase count </button>
      <button onClick={() => dispatch(decrement())}>increase count </button>
      <button onClick={() => dispatch(reset())}>reset </button>
    </div>
  );
};

export default B;
