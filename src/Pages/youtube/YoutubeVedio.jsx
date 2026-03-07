import React from "react";
import Swal from "sweetalert2";

const YoutubeVedio = () => {
  const handlePlay = () => {
    Swal.fire({
      html: `
        <div style="position:relative;padding-bottom:56.25%;height:0;">
          <iframe 
            src="https://www.youtube.com/embed/_dM6298VAGI?autoplay=1"
            style="position:absolute;top:0;left:0;width:100%;height:100%;border-radius:10px"
            frameborder="0"
            allow="autoplay; encrypted-media"
            allowfullscreen
          ></iframe>
        </div>
      `,
      width: "800px",
      showConfirmButton: false,
      background: "#111827",
    });
  };

  return (
    <div className="flex justify-center py-16">
      <div
        onClick={handlePlay}
        className="relative cursor-pointer group max-w-xl"
      >
        {/* Thumbnail */}
        <img
          src="https://img.youtube.com/vi/_dM6298VAGI/maxresdefault.jpg"
          alt="youtube"
          className="rounded-xl shadow-xl group-hover:scale-105 transition duration-300"
        />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              width="30"
              height="30"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YoutubeVedio;