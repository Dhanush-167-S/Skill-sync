import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { setUser } from "@/redux/authSlice";
import { API } from "@/utils/constant";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await API.post("/api/v1/user/logout");
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="bg-white border border-b-gray-200">
      <div className="flex items-center justify-between max-w-7xl mx-auto h-16 px-4 md:px-0">
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold">
            <Link to={"/"}>
              Skill <span className="text-purple-600"> Sync</span>
            </Link>
          </h1>
        </div>
        {/* Navlinks */}
        <div className="flex items-center gap-12">
          <ul className="flex items-center font-medium gap-5">
            {user?.role === "recruiter" ? (
              <>
                <li>
                  <Link to={"/admin/companies"}>Companies</Link>
                </li>
                <li>
                  <Link to={"/admin/jobs"}>Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to={"/"}>Home</Link>
                </li>
                <li>
                  <Link to={"/jobs"}>Jobs</Link>
                </li>
                <li>
                  <Link to={"/browse"}>Browse</Link>
                </li>
              </>
            )}
          </ul>
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to={"/login"}>
                <Button variant="outline">Login</Button>
              </Link>
              <Link to={"/signup"}>
                <Button className={"bg-purple-700 hover:bg-purple-800"}>
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className={"cursor-pointer"}>
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="user profile pic"
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className={"w-80 mr-2"}>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Avatar className={"cursor-pointer"}>
                      <AvatarImage
                        src={user?.profile?.profilePhoto}
                        alt="user profile pic"
                      />
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{user?.fullname}</h4>
                      <p className="text-sm text-muted-foreground">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col my-2 text-gray-600">
                    {user?.role === "student" && (
                      <div className="flex w-fit items-center gap-2 cursor-pointer">
                        <User2 />
                        <Button
                          variant="link"
                          onClick={() => navigate("/profile")}
                        >
                          <Link to={"/"}>View Profile</Link>
                        </Button>
                      </div>
                    )}
                    <div className="flex items-center w-fit cursor-pointer gap-2">
                      <LogOut />
                      <Button onClick={logoutHandler} variant="link">
                        Logout
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};
export default Navbar;
