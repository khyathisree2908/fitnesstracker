import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            className="user-name"
            type="text"
            placeholder="Username"
            required
          />
          <input
            className="user-name"
            type="email"
            placeholder="Email"
            required
          />
          <input
            className="user-name"
            type="password"
            placeholder="Password"
            required
          />
          <button className="submit-button" type="submit">
            Register
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
