import { useState, useEffect, Fragment } from 'react';
import { Routes, Route, Link } from "react-router-dom";
import './App.css';
import PostsIndex from "./pages/PostsIndex";
import Post from "./pages/Post";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PostsIndex />} />
      <Route path="/post/:id" element={<Post />} />
    </Routes>
  )
}

export default App
