import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import CartList from "./CartList";
import CartProfile from "./CartProfile";
import Paper from "@mui/material/Paper";
import { Route, Routes } from "react-router";

const CartTask = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        {/* left side */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper
            sx={{ p: 2, overflow: "scroll", height: "500px", gap: "20px" }}
          >
            <CartList />
          </Paper>
        </Grid>

        {/* right side */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper
            sx={{ p: 2, overflow: "scroll", height: "500px", gap: "20px" }}
          >
            <Routes>
              <Route path="/carts/:id" element={<CartProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartTask;
