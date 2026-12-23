import logo from "./logo.svg";
import "./App.css";
import BasicAPIs from "./basic-apis/BasicAPIs";
import UserAPIs from "./basic-apis/UserAPIs";
import UserApp from "./user-app/UserApp";
import { BrowserRouter } from "react-router";
import ProductTask from "./route-path-using-api/ProductTask";

import CartTask from "./route-path-using-api/CartTask";
import Root from "./usereducer/usecontext/Root";

function App() {
  return (
    <div>
      <BasicAPIs />
      {/* <UserAPIs /> */}
      {/* <UserApp /> */}
      <BrowserRouter>
        {/* <ProductTask /> */}
        {/* <CartTask /> */}
      </BrowserRouter>
      <Root />
    </div>
  );
}

export default App;
