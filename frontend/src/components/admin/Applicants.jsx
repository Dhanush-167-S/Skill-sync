import { useParams } from "react-router-dom";
import Navbar from "../shared/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { API } from "@/utils/constant";
import { setAllApplicants } from "@/redux/applicationSlice";
import ApplicationTable from "./ApplicationTable";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.application);
  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await API.get(
          `/api/v1/application/${params.id}/applicants`,
        );
        dispatch(setAllApplicants(res.data.job));
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, []);
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-xl my-5">
          Applicants {applicants?.applications?.length}
        </h1>
        <ApplicationTable />
      </div>
    </div>
  );
};
export default Applicants;
