import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

const ProductProfile = () => {
  const { category } = useParams();

  const [data, setData] = useState([]);

  const loadData = async () => {
    const response = await axios.get(
      `https://fakestoreapi.com/products/category/${category}`,
    );

    setData(response.data);
  };

  useEffect(() => {
    loadData();
  }, [category]);

  return (
    <>
      <h3>Product Profile</h3>

      <Grid container spacing={2}>
        {data.map((p) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
            <Card
              sx={{
                p: 2,
                height: "80%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderRadius: 3,
                boxShadow: 3,
                bgcolor: "white",
                "&:hover": {
                  boxShadow: 8,
                  transform: "scale(1.02)",
                  transition: "0.3s",
                },
              }}
            >
              <img
                src={p.image}
                width="100%"
                height="150"
                alt={p.title}
                style={{ objectFit: "contain" }}
              />

              <h4>{p.title}</h4>
              <p>Price: ${p.price}</p>
              <p>{p.description}</p>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ProductProfile;
