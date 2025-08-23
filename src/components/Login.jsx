import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { EMAIL, PASSWORD, TOKEN } from "../redux/slices/AuthSlice";
import { userLogin } from "../api/auth";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { email, password } = useSelector((state) => state.auth);
  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const data = await userLogin(email, password);
      console.log("this is coming as response in login", data);
      if (data.response?.status === 401) {
        alert("User doesn't exist! Please Signup");
      }
      if (Object.keys(data)?.length > 0) {
        localStorage.setItem("token", data.access_token);
      }
      dispatch(TOKEN({ token: data }));
      if (data.access_token) {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error full:", error.response);

      alert(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };
  const onEmailChange = (e) => {
    dispatch(
      EMAIL({
        email: e.target.value,
      })
    );
  };
  const onPasswordChange = (e) => {
    dispatch(
      PASSWORD({
        password: e.target.value,
      })
    );
  };
  return (
    <form
      className="flex flex-col border w-[400px] h-[350px] m-auto mt-15 p-5 gap-4 rounded-md"
      onSubmit={submitForm}
    >
      <h1 className="text-3xl text-center">Login</h1>
      <div className="flex flex-col gap-1 ">
        <p>Email: </p>
        <div className="border border-gray-400 px-2 rounded-lg">
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={onEmailChange}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p>Password: </p>
        <div className="border border-gray-400 px-2 rounded-lg relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="*******"
            name="password"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={onPasswordChange}
          />
          <button
            className="absolute right-2 top-1.5"
            onClick={(e) => {
              e.preventDefault();
              setShowPassword(!showPassword);
            }}
          >
            <VisibilityOffIcon />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <button className="flex items-center justify-center gap-2 bg-red-400 text-white font-medium py-1 px-40 rounded-lg shadow-md hover:shadow-lg hover:bg-red-300 hover:cursor-pointer mt-3 m-auto">
          Login
        </button>
        <p
          className="text-xl text-center font-medium hover:cursor-pointer hover:text-gray-400"
          onClick={() => navigate("/auth/signup")}
        >
          Create New Account &gt;
        </p>
      </div>
    </form>
  );
};

export default Login;
