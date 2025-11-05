import React from "react";
import "../css/App.css";
import { Link, Route, Switch } from "react-router-dom";
import { Container } from "@mui/material";
import { Users } from "./screens/Users";
import { About } from "./screens/About";

function App() {
  return (
    <div>
      <nav>
        <ul>
          <Link to="/">Home</Link>
        </ul>
        <ul>
          <Link to="/about">About</Link>
        </ul>
        <ul>
          <Link to="/users">Users</Link>
        </ul>
      </nav>

      <Switch>
        <Route path={"/about"}>
          <About />
        </Route>
        <Route path={"/users"}>
          <Users />
        </Route>
        <Route path={"/"}>
          <Home />
        </Route>
      </Switch>
    </div>
  );
}
function Home() {
  return <Container>Home</Container>;
}

export default App;
