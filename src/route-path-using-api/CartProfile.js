import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import axios from "axios";
import { useParams } from "react-router";

const CartProfile = () => {
  const [data, setData] = useState({});
  const { id } = useParams();

  const loadData = async () => {
    const response = await axios.get(`https://dummyjson.com/carts/${id}`);
    setData(response.data);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  return (
    <>
      <h3>Cart Profile</h3>

      <p>Cart ID: {data.id}</p>
      <p>Total: {data.total}</p>

      {data.products?.map((p) => (
        <Card key={p.id} sx={{ p: 2, mb: 2 }}>
          <p>Title: {p.title}</p>
          <p>Price: {p.price}</p>
          <p>Quantity: {p.quantity}</p>
          <p>Total: {p.total}</p>
        </Card>
      ))}
    </>
  );
};

export default CartProfile;
