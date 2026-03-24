import { setSearchedQuery } from "@/redux/jobSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
  "DevOps Engineer",
  "Mobile App Developer",
  "UI/UX Designer",
  "Machine Learning Engineer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="my-24">
      <Carousel
        opts={{
          align: "start",
          duration: 15, // default is ~25–30, lower = faster/snappier
          dragFree: true, // allows free scrolling without snapping delay
        }}
        className="relative w-full max-w-4xl mx-auto px-10"
      >
        <CarouselContent className="px-2 py-2">
          {category.map((cat, index) => (
            <CarouselItem
              key={index}
              className="basis-auto flex justify-center sm:basis-1/2 lg:basis-1/3"
            >
              <Button
                onClick={() => searchJobHandler(cat)}
                className="rounded-full px-6 py-3 bg-white border border-gray-200 text-gray-700 shadow-md hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-0" />
        <CarouselNext className="right-0" />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
