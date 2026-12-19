import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { Route, Routes } from "react-router";
import ProductList from "./ProductList";
import ProductProfile from "./ProductProfile";

const ProductTask = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        {/* left side */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "palegreen",
              overflow: "scroll",
              height: "300px",
            }}
          >
            <ProductList />
          </Paper>
        </Grid>

        {/* right side */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "palegreen",
              overflow: "scroll",
              height: "800px",
              width: "760px",
            }}
          >
            <Routes>
              <Route path="/products/:category" element={<ProductProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductTask;
