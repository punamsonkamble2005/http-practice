import React, { useRef } from "react";
import AddUser from "./AddUser";
import UserList from "./UserList";
const UserApp = () => {
  const refContainer = useRef();
  const reloadUsers = () => {
    refContainer?.current?.loadData();
  };
  return (
    <>
      <h3> User App</h3>
      <hr />
      <AddUser reloadUsers={reloadUsers} />
      <hr />
      <UserList ref={refContainer} />
    </>
  );
};
export default UserApp;
