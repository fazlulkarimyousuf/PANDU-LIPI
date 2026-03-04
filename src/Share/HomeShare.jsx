import Home from "../Components/Home/Home";
import Accordion from "../Pages/Accordion/Accordion";
import BookCard from "../Pages/BookCard/BookCard";
// import Testimonial from "../Pages/Testimonial/Testimonial";

const HomeShare = () => {
  return (
    <div className="bg-white text-black">
      <Home></Home>
      <BookCard></BookCard>
      <Accordion></Accordion>
    </div>
  );
};

export default HomeShare;
