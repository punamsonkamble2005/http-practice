import React, { useReducer, useState } from "react";
import { CounterContext } from "./CounterContext";
import A from "./A";
import C from "./C";
import B from "./B";

const Root = () => {
  // const [count, setCount] = useState(0);
  // const increment = (value = 1) => setCount(count + value);
  // const decrement = (value = 1) => setCount(count - value);
  // const reset = (value = 0) => setCount(0);
  // ation is an object having type field and optionaly "payload" field
  // avtion={
  // type:""
  // payload:5
  // }
  const counterReducer = (count, action) => {
    switch (action?.type) {
      case "increment": {
        if (!isNaN(action?.payload))
          return count + parseFloat(action?.payload + "");
        else return count + 1;
      } //increment
      case "decrement": {
        if (!isNaN(action?.payload))
          return count + parseFloat(action?.payload + "");
        else return count - 1;
      } //decrement
      case "reset": {
        return 0;
      } //increment
    }
  };
  const [count, dispatch] = useReducer(counterReducer, 0);
  const increment = (payload) => {
    const action = { type: "increment" };
    if (payload == 0 || payload) {
      action.payload = payload;
    }
    return action;
  };
  const decrement = (payload) => {
    const action = { type: "increment" };
    if (payload == 0 || payload) {
      action.payload = payload;
    }
    return action;
  };
  const reset = () => ({ type: "reset" });
  return (
    <div>
      <h3>Root element </h3>
      <CounterContext value={{ count, dispatch, increment, decrement, reset }}>
        <A />
        <B />
        <C />
      </CounterContext>
    </div>
  );
};

export default Root;
