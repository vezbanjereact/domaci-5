import React from "react";

import VIDEOS from "./../videos.json";

const AllVideos = () => {
  return VIDEOS.map((video, key) => {
    return (
      <a href={video.url} key={key}>
        <h3>{video.title}</h3>
        <img src={video.cover} />
      </a>
    );
  });
};

export default AllVideos;
