import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { setSearchedQuery } from "@/redux/jobSlice";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="text-center px-4">
      <div className="flex flex-col gap-5 my-10">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-red-600 font-semibold shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
          #1 Job Hunt Platform
        </span>
        <h1 className="text-5xl font-bold">
          Search, Apply & <br /> Get your{" "}
          <span className="text-purple-600">Dream Jobs</span>{" "}
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          Discover thousands of job opportunities from top companies. Search,
          apply, and take the next step toward building your dream career.
        </p>
        <div className="flex md:w-[40%] w-[60%]  shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
          <input
            type="text"
            placeholder="Find your dream jobs"
            onChange={(e) => setQuery(e.target.value)}
            className="outline-none border-none w-full"
          />
          <Button
            onClick={searchJobHandler}
            className={"rounded-r-full bg-purple-600"}
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
export default HeroSection;
