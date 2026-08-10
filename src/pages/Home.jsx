import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  const name = localStorage.getItem("name");
  const email = localStorage.getItem("email");
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  useEffect(() => {
    if (isLoggedIn !== "true") {
      navigate("/login");
      return;
    }

    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((response) => response.json())
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
        setLoading(false);
      });
  }, [isLoggedIn, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (isLoggedIn !== "true") {
    return null;
  }

  return (
    <div className="container">
      <h1>Welcome, {name}! 🎉</h1>

      <p>You are successfully logged in.</p>

      <div className="profile-card">
        <h2>👤 Profile</h2>

        <div className="profile-item">
          <span>Name</span>
          <strong>{name}</strong>
        </div>

        <div className="profile-item">
          <span>Email</span>
          <strong>{email}</strong>
        </div>
      </div>

      <div className="api-section">
        <h2>🌐 API Data</h2>

        {loading ? (
          <p>Loading data...</p>
        ) : post ? (
          <div className="api-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ) : (
          <p>Unable to load API data.</p>
        )}
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Home;