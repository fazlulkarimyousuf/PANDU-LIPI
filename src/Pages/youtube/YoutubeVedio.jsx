import React from "react";

const YoutubeVedio = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/_dM6298VAGI?si=TtqK03kiRKPno9uY"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YoutubeVedio;