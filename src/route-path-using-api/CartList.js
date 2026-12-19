import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import axios from "axios";
import { Link } from "react-router";
const CartList = () => {
  const [data, setData] = useState([]);
  const loadData = async () => {
    const response = await axios.get("https://dummyjson.com/carts");
    setData(response.data.carts);
  };
  useEffect(() => {
    loadData();
  }, []);
  return (
    <>
      <h3> Cart List</h3>
      {data.map((c) => {
        return (
          <Link to={`/carts/${c.id}`} key={c.id}>
            <p> {c.id}</p>
          </Link>
        );
      })}
    </>
  );
};
export default CartList;
