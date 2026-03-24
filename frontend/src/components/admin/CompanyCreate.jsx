import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { API } from "@/utils/constant";
import { setSingleCompany } from "@/redux/companySlice";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Navbar from "../shared/Navbar";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const registerNewCompany = async () => {
    try {
      setLoading(true);
      const res = await API.post(
        "/api/v1/company/register",
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        console.log(companyId);

        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <div className="my-10">
          <h1 className="text-2xl font-bold">Your Company Name</h1>
          <p className="text-gray-500">
            What would you like to give your company name ? you can change this
            later.
          </p>
        </div>
        <Label>Company Name</Label>
        <Input
          type="text"
          className={"my-2"}
          value={companyName}
          placeholder="JobHunt , Zoho , Zerodha etc."
          onChange={(e) => setCompanyName(e.target.value)}
        />
        <div className="flex items-center gap-2 my-10">
          <Button
            variant="outline"
            onClick={() => navigate("/admin/companies")}
          >
            Cancel
          </Button>
          {loading ? (
            <Button disabled onClick={registerNewCompany}>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait...
            </Button>
          ) : (
            <Button onClick={registerNewCompany}>Continue</Button>
          )}
        </div>
      </div>
    </div>
  );
};
export default CompanyCreate;
