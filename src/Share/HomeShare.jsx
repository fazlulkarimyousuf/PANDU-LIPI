import Home from "../Components/Home/Home";
import Accordion from "../Pages/Accordion/Accordion";
import BookCard from "../Pages/BookCard/BookCard";
import YoutubeVedio from "../Pages/youtube/YoutubeVedio";

const HomeShare = () => {
  return (
    <div className="bg-white text-black">
      <Home></Home>
      <BookCard></BookCard>
      <Accordion></Accordion>
      <YoutubeVedio></YoutubeVedio>
    </div>
  );
};

export default HomeShare;
