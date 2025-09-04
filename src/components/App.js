import React, { useState } from "react";
import {
  BrowserRouter,
  Route,
  Switch,
  Redirect,
  Link
} from "react-router-dom";
import "./../styles/App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Private Route wrapper
  const PrivateRoute = ({ component: Component, ...rest }) => (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );

  // ✅ Login Page
  const LoginPage = () => (
    <div className="main-container">
      <h2>Login Page</h2>
      <button onClick={() => setIsAuthenticated(true)}>Login</button>
    </div>
  );

  // ✅ Home Page (Private)
  const HomePage = () => (
    <div className="main-container">
      <h2>Welcome to the Home Page</h2>
      <p>This is a private route. You are logged in ✅</p>
    </div>
  );

  return (
    <BrowserRouter>
      {/* ✅ Navigation */}
      <nav>
        <Link to="/login">Login</Link> | <Link to="/home">Home</Link>
        <span style={{ marginLeft: "15px" }}>
          Status: {isAuthenticated ? "Logged In" : "Logged Out"}
        </span>
      </nav>

      {/* ✅ Route Setup */}
      <Switch>
        <Route path="/login" component={LoginPage} />
        <PrivateRoute path="/home" component={HomePage} />
        <Redirect from="*" to="/login" />
      </Switch>
    </BrowserRouter>
  );
}

export default App;
