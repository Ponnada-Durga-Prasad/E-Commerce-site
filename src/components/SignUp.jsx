import { useState } from "react";
import { useDispatch } from "react-redux";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import {
  SIGNUP_FAILURE,
  SIGNUP_REQUEST,
  SIGNUP_SUCCESS,
} from "../redux/slices/SignUpSlice";
import axios from "axios";
const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleCheckbox = () => {
    setIsChecked(!isChecked);
  };
  const submitForm = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "https://api.escuelajs.co/api/v1/users/is-available",
      {
        email: formData.email,
      }
    );
    console.log("availble or not", res.data.isAvailable);
    if (!isChecked) {
      alert("Please! accpet the terms and conditions");
      return;
    }

    try {
      //   check if user already exits or not

      dispatch(SIGNUP_REQUEST());
      const response = await axios.post(
        "https://api.escuelajs.co/api/v1/users/",
        {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          password: formData.password,
          avatar: "https://api.lorem.space/image/face?w=640&h=480&r=1234",
        }
      );

      dispatch(
        SIGNUP_SUCCESS({
          user: response.data.user,
          email: response.data.email,
        })
      );
      navigate("/login");
      // console.log(response.data);

      console.log("Signup success:", response.data);
    } catch (err) {
      dispatch(SIGNUP_FAILURE(err.response?.data?.message || "Signup failed"));
      console.error("Signup error:", err);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // console.log(value);
  };
  return (
    <form
      className="flex flex-col border w-[400px] h-[640px] m-auto mt-5 p-5 gap-4 rounded-md"
      onSubmit={submitForm}
    >
      <h1 className="text-3xl text-center">Signup</h1>
      <div className="flex flex-col gap-1 ">
        <p>First Name: </p>
        <div className="border border-gray-400 px-2 rounded-lg">
          <input
            name="firstName"
            type="text"
            placeholder="Enter your first name"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={handleChange}
            value={formData.firstName}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1 ">
        <p>Last Name: </p>
        <div className="border border-gray-400 px-2 rounded-lg">
          <input
            name="lastName"
            type="text"
            placeholder="Enter your last name"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={handleChange}
            value={formData.lastName}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1 ">
        <p>Email: </p>
        <div className="border border-gray-400 px-2 rounded-lg">
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={handleChange}
            value={formData.email}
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
            onChange={handleChange}
            value={formData.password}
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
      <div className="flex flex-col gap-1">
        <p>Confirm Password: </p>
        <div className="border border-gray-400 px-2 rounded-lg relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="*******"
            name="confirm-password"
            className="h-[40px] border-none focus:outline-none w-[340px]"
            required
            onChange={handleChange}
          />
          <button
            className="absolute right-2 top-1.5"
            onClick={(e) => {
              e.preventDefault();
              setShowConfirmPassword(!showConfirmPassword);
            }}
          >
            <VisibilityOffIcon />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <input type="checkbox" onChange={handleCheckbox} />
          <p>I accept all Terms & Conditions</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-red-400 text-white font-medium py-2 px-6 rounded-lg shadow-md hover:shadow-lg hover:bg-red-300 mt-3">
          Create New Account
        </button>
        <p
          className="text-xl text-center font-medium hover:cursor-pointer hover:text-gray-400"
          onClick={() => navigate("/login")}
        >
          Already Registed! Please Login &gt;
        </p>
      </div>
    </form>
  );
};

export default SignUp;
