import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Video from "./Components/Video";
import "./App.css";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="video/:id" element={<Video />}></Route>
        </Routes>
      </BrowserRouter>
      {/* <AllVideos /> */}
    </>
  );
};

export default App;
