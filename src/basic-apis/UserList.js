import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
const UserList = () => {
  const [data, setData] = useState([]);
  const loadData = async () => {
    const response = await fetch("https://dummyjson.com/users");
    const data = await response.json();
    setData(data?.users);
  };
  useEffect(() => {
    // one time
    loadData();
  }, []);
  return (
    <Container>
      <h3> user list </h3>
      <Grid container spacing={2}>
        {Array.isArray(data) &&
          data?.map((user) => (
            <Grid size={{ xs: 12, md: 4, lg: 3 }} key={user?.id}>
              <Card sx={{ p: 2 }}>
                <img
                  src={user?.image}
                  alt={user?.firstName}
                  style={{ width: "100%", height: 200 }}
                />
                <h4> {user?.lastName}</h4>
                <p>
                  <b> Gender :</b> {user?.gender}
                </p>
                <p>
                  <b> Height :</b> {user?.height}
                </p>
                <p>
                  <b> Weight :</b> {user?.weight}
                </p>
                {/* <Rating value={prod?.rating} readOnly /> */}
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
};
export default UserList;
