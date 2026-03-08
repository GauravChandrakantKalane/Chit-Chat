import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { Button, Snackbar } from "@mui/material";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addUser } from "../redux/feature/userSlice";
import { BASE_URL } from "../utils";

const loginSchema = z.object({
 email: z
     .string()
     .regex(
       /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
       "Invalid email format"
     ),
  password: z.string().min(8, "Minimum 8 characters long"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function Login() {
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setOpenToast(false);
    setToastMessage('');
    try {
      const response = await axios.post(
        `${BASE_URL}user/login`,
        data,
        { headers: { "Content-Type": "Application/JSON" } }
      );
        setOpenToast(true);
      setToastMessage('Login Successful');
       localStorage.setItem("userInfo", JSON.stringify(response.data));
      dispatch(addUser((response.data)));
      navigation("/chat")

    } catch (err: any) {
      setOpenToast(true);
      setToastMessage(err.message)
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-6 space-y-4"
      >
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            {...register("email")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          variant="contained"
          type="submit"
          className="w-full mt-6"
          sx={{ textTransform: "none", py: 1.5 }}
        >
          Login
        </Button>
      </form>
      <Snackbar
        open={openToast}
        autoHideDuration={6000}
        message={toastMessage}
      />
    </>
  );
}

export default Login;
