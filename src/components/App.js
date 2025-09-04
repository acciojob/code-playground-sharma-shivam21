import React, { useState } from "react";
import { BrowserRouter as Router, Route, Switch, Link, Redirect } from "react-router-dom";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>My Assignment App</h1>

        {/* Navigation Links */}
        <nav>
          
          <Link to="/playground" style={{ marginRight: "10px" }}>Playground</Link>
          <Link to="/login">Login</Link>
        </nav>

        <hr />

        <Switch>
       

          {/* Playground Page (Protected) */}
          <Route
            path="/playground"
            render={() =>
              isAuthenticated ? (
                <Playground />
              ) : (
                <p>You are not logged in, please login first.</p>
              )
            }
          />

          {/* Login Page */}
          <Route
            path="/login"
            render={() => (
              <Login
                isAuthenticated={isAuthenticated}
                handleLogin={handleLogin}
                handleLogout={handleLogout}
              />
            )}
          />

          {/* Redirect unknown routes */}
          <Redirect to="/" />
        </Switch>
      </div>
    </Router>
  );
}



// Playground Page
function Playground() {
  return <h2>🎉 Welcome to the Playground! You are logged in.</h2>;
}

// Login Page
function Login({ isAuthenticated, handleLogin, handleLogout }) {
  return (
    <div>
      <h2>Login Page</h2>
      {!isAuthenticated ? (
        <>
          <button onClick={handleLogin}>Login</button>
          <p>You are not logged in yet.</p>
        </>
      ) : (
        <>
          <button onClick={handleLogout}>Logout</button>
          <p>You are successfully logged in!</p>
        </>
      )}
    </div>
  );
}

export default App;
