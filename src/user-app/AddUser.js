import React from "react";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { useForm } from "react-hook-form";
import axios from "axios";

const AddUser = ({ reloadUsers }) => {
  const { register, handleSubmit, reset } = useForm();

  const createUser = (user) => {
    // console.log("User :",user);
    axios
      .post("http://localhost:8080/users", user)
      .then((response) => {
        reset({
          name: "",
          mobile: "",
          password: "",
          city: "",
          avatar: "",
        });
        reloadUsers();
        alert("created successfully");
      })
      .catch((error) => {
        console.log("Error:", error);
        console.log("Response:", error.response);
        alert("could not create");
      });
  };

  return (
    <Container>
      <Paper sx={{ p: 2 }} component="form" onSubmit={handleSubmit(createUser)}>
        <Grid spacing={2} container>
          <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              label="Name"
              {...register("name")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              label="Mobile"
              {...register("mobile")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              label="City"
              {...register("city")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              label="Password"
              type="password"
              {...register("password")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              label="Avatar"
              {...register("avatar")}
            />
          </Grid>

          <Grid size={12}>
            <Button type="submit" variant="contained">
              Create
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default AddUser;
// npx json-server src/server/db.json --port 8080
