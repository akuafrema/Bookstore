import React from "react";
import { Routes, Route, } from "react-router-dom";
import SignUp from "./components/SignUp";
import Bookstore from "./components/Bookstore";



function App() {
  return (
    <Routes>
      <Route path="/" element={<SignUp />} />
      <Route path="/bookstore" element={<Bookstore />} />
    </Routes>
  );
}

export default App;
