import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import axios from "axios";
import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";

const Link = ({ children, ...props }) => (
  <NavLink {...props}>
    <Button variant="contained" fullWidth>
      {children}
    </Button>
  </NavLink>
);

const ProductList = () => {
  const [data, setdata] = useState([]);

  const loadData = async () => {
    const response = await axios.get(
      "https://fakestoreapi.com/products/categories",
    );

    setdata(response.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Box sx={{ position: "sticky", top: 0 }}>
        <h3>Product List</h3>
      </Box>

      <Stack spacing={2}>
        {data.map((cat) => (
          <Link to={`/products/${cat}`} key={cat}>
            {cat}
          </Link>
        ))}
      </Stack>
    </>
  );
};

export default ProductList;
