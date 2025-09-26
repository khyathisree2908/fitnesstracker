import { Link, useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-heading">Login</h2>
        <form onSubmit={handleLogin}>
          <input
            className="user-name"
            type="text"
            placeholder="Username"
            required
          />
          <input
            className="user-name"
            type="password"
            placeholder="Password"
            required
          />
          <button className="submit-button" type="submit">
            Login
          </button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
