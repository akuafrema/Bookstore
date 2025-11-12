import { useState } from "react"; 
import { Link } from "react-router-dom";

function SignUp() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const user = { email, username, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully!");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow-xl max-w-md w-full"
      >
        <h1 className="text-2xl font-bold text-center mb-6">Create an account! 😊</h1>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-lg mb-6"
        />

        <button className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800">
          Sign Up
        </button>
         <Link 
       to="/bookstore"
       className="text-gray-600 cursor-pointer p-25"
    >
        Follow up to main page
    </Link>
      </form>
    </div>   
  );
}

export default SignUp;
