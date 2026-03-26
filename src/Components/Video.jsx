import React from "react";
import { useParams } from "react-router-dom";
import VIDEOS from "./../videos.json";
import "./../App.css";

const Video = () => {
  const { id } = useParams();

  const video = VIDEOS.filter((video) => {
    return video.id == id;
  });

  if (video.length === 0) {
    return <p className="text-4xl font-bold">This video does not exist </p>;
  }

  return (
    <div>
      <h1 className="font-bold">{video[0].title}</h1>
      <p>{video[0].url}</p>
      <iframe src={video[0].url} />
    </div>
  );
};

export default Video;
