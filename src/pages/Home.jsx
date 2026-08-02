import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  const name = localStorage.getItem("name");

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="container">
      <h1>Welcome, {name}! 🎉</h1>

      <p>You have successfully logged in.</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Home;