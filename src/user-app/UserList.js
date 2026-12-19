import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
// import IconButtonButton from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import axios from "axios";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import Swal from "sweetalert2";
import EditUser from "./EditUser";

const UserList = (props, ref) => {
  const [user, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [open, setOpen] = useState(false);

  const loadData = async () => {
    const { data } = await axios.get("http://localhost:8080/users");
    if (data) setUsers(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  useImperativeHandle(ref, () => ({
    loadData,
  }));

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed)
        axios
          .delete("http://localhost:8080/users/" + id)
          .then((response) => {
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
            loadData();
          })
          .catch((error) => {
            Swal.fire({
              title: "not Deleted!",
              text: "Your file has not been deleted.",
              icon: "error",
            });
          });
    });
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpen(true);
  };

  return (
    <Container>
      <h3>User List</h3>

      <EditUser
        loadData={loadData}
        open={open}
        onClose={() => setOpen(false)}
        selectedUser={selectedUser}
      />

      <Grid container spacing={2}>
        {Array.isArray(user) &&
          user?.map((user) => (
            <Grid key={user?.id} size={{ xs: 12, md: 4, lg: 3 }}>
              <Card sx={{ p: 2 }}>
                <img
                  src={user?.avatar}
                  style={{ width: "100%", height: 200 }}
                />
                <h3>{user?.name}</h3>
                <p>
                  <b> Mobile:</b> {user?.mobile}
                </p>
                <p>
                  <b> City:</b> {user?.city}
                </p>

                <IconButton onClick={() => handleEdit(user)}>
                  <EditIcon />
                </IconButton>

                <IconButton onClick={() => handleDelete(user?.id)}>
                  <DeleteIcon />
                </IconButton>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
};

export default forwardRef(UserList);
