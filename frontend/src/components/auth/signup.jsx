import { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup } from "../ui/radio-group";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { setLoading, setUser } from "@/redux/authSlice";
import { API } from "@/utils/constant";
import { toast } from "sonner";

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, loading } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    if (e.target.type === "file") {
      setInput({ ...input, file: e.target.files[0] });
    } else {
      setInput({ ...input, [e.target.name]: e.target.value });
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await API.post("/api/v1/user/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto mt-16">
        <form
          onSubmit={submitHandler}
          className="w-2/3 md:w-1/2 border border-gray-200 shadow-xl rounded-md p-4"
        >
          <h1 className="text-xl font-bold mb-6">Signup</h1>
          <div className="mb-4 space-y-2">
            <Label>Fullname</Label>
            <Input
              type={"text"}
              name="fullname"
              value={input.fullname}
              onChange={changeEventHandler}
              placeholder="Your fullname"
            />
          </div>
          <div className="mb-4 space-y-2">
            <Label>Email</Label>
            <Input
              type={"text"}
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="Your email"
            />
          </div>
          <div className="mb-4 space-y-2">
            <Label>Phone Number</Label>
            <Input
              type={"text"}
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              placeholder="Your Phonenumber"
            />
          </div>
          <div className="mb-4 space-y-2">
            <Label>Password</Label>
            <Input
              type={"password"}
              name="password"
              value={input.password}
              onChange={changeEventHandler}
              placeholder="Your password"
            />
          </div>
          <div className="flex items-center justify-between">
            <RadioGroup className={"flex items-center gap-4 my-5"}>
              <div className="flex items-center space-x-2">
                <Input
                  id="r1"
                  name="role"
                  type={"radio"}
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className={"cursor-pointer"}
                />
                <Label htmlFor="r1">Student</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  id="r2"
                  name="role"
                  type={"radio"}
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  className={"cursor-pointer"}
                />
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
            <div className="flex items-center gap-2">
              <Label>Profile</Label>
              {/* accept="image/*" */}
              <Input
                accept="image/*"
                type={"file"}
                onChange={changeEventHandler}
                className={"cursor-pointer"}
              />
            </div>
          </div>
          {loading ? (
            <Button disabled className={"w-full my-4"}>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait...
            </Button>
          ) : (
            <Button type="submit" className={"w-full my-4"}>
              Signup
            </Button>
          )}
          <span className="text-sm">
            Already have an account{" "}
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};
export default Signup;
