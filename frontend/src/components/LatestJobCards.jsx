import { useNavigate } from "react-router-dom";
import { Badge } from "./ui/badge";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  const jobHandler = (job) => {
    navigate(`/description/${job._id}`);
  };
  return (
    <div
      onClick={() => jobHandler(job)}
      className="p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer"
    >
      <div>
        <h1 className="font-medium text-lg">{job?.company?.name}</h1>
        <p className="text-sm text-gray-500">India</p>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <div className="space-x-3 mt-2">
        <Badge className={"bg-gray-200/60 text-blue-700 font-bold"}>
          {job?.position} Positions
        </Badge>
        <Badge className={"bg-gray-200/60 text-red-700 font-bold"}>
          {job?.jobType} jobType
        </Badge>
        <Badge className={"bg-gray-200/60 text-purple-700 font-bold"}>
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};
export default LatestJobCards;
