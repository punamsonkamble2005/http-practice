import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import axios from "axios";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const EditUser = ({ selectedUser, open, onClose, loadData }) => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      ...selectedUser,
    },
  });

  useEffect(() => {
    reset({
      ...selectedUser,
    });
  }, [selectedUser, reset]);

  const editUser = (user) => {
    axios
      .put("http://localhost:8080/users/" + selectedUser?.id, user)
      .then((response) => {
        loadData();
        onClose(); // to close dialog
        Swal.fire("User updated", "user updated successfully", "success");
      })
      .catch((error) => {
        console.error(error);
        Swal.fire("Update failed", "user not updated", "error");
      });
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit User</DialogTitle>
      <DialogContent>
        <Paper sx={{ p: 2 }} component="form" onSubmit={handleSubmit(editUser)}>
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
                Update
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </DialogContent>
    </Dialog>
  );
};

export default EditUser;
