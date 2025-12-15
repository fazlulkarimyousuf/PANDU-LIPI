import { useState } from "react";

const VideoAd = () => {
  const [ setShowAd] = useState(false);

  //   // ৩০ সেকেন্ড পরে ভিডিও অ্যাড দেখাবে (30000 মিলিসেকেন্ড)
  //   useEffect(() => {
  //     const timer = setTimeout(() => {
  //       setShowAd(true);
  //     }, 30000); // 30000 মিলিসেকেন্ড = ৩০ সেকেন্ড

  //     return () => clearTimeout(timer);
  //   }, []);

  //   if (!showAd) return null;

  return (
    <div className="fixed bottom-5 right-5 w-[320px] z-50 rounded-2xl shadow-lg overflow-hidden bg-white border border-gray-200">
      <div className="relative">
        <iframe
          width="100%"
          height="200"
          src="https://www.youtube.com/embed/oBM6FzrRIg0?autoplay=1&mute=1"
          title="YouTube Video Ad"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="w-full"
        ></iframe>
        <button
          onClick={() => setShowAd(false)}
          className="absolute top-2 right-2 bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center hover:bg-opacity-80"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default VideoAd;
