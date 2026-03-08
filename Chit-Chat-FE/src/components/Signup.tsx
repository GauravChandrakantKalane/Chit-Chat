import React, { useState } from 'react'
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from "react-hook-form"
import { Button, Snackbar } from '@mui/material';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { addUser } from '../redux/feature/userSlice';
import { BASE_URL } from '../utils';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const signupSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  email: z
    .string()
    .regex(
      /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
      "Invalid email format"
    ),
  password: z.string().min(8, "Minimum 8 characters long").trim(),
  confirmPassword: z.string().min(8, "Minimum 8 characters long").trim(),
  // pic: z
  //   .any()
  //   .refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
  //   .refine(
  //     (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
  //     "Only .jpg, .jpeg, .png and .webp formats are supported."
  //   ),
});

type SignUpFormData = z.infer<typeof signupSchema>;


function Signup() {
  const [picUrl, setPicUrl] = useState(null);
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigate();
    const { handleSubmit,register,formState:{errors} } = useForm<SignUpFormData>({
        resolver:zodResolver(signupSchema)
    })
  
  const handleProfilePicUpload = (pic:any) => {
    setOpenToast(false);
    setToastMessage('');
    if (pic === undefined) {
      setOpenToast(true);
      setToastMessage('Image not Selected')
      return;
    }

    if (pic.type === 'image/jpeg' || pic.type === "image/png") {
      const data = new FormData();
      data.append('file', pic)
    }
  }

     const onSubmit = async (data: SignUpFormData) => {
       try {
         const response = await axios.post(`${BASE_URL}user/register`, data, { headers: { "Content-Type": "Application/JSON" } });
         if (response?.status === 201) {
           setOpenToast(true);
           setToastMessage('User Registered Successfully!')
            localStorage.setItem("userInfo", JSON.stringify(response.data));
                 dispatch(addUser((response.data)));
                 navigation("/chat")
         }
       } catch (err:any){
         setOpenToast(true);
         setToastMessage("Something Went Wrong")
       }
     };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-6 space-y-4"
      >
        {/* Name */}
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name*
          </label>
          <input
            id="text"
            {...register("name")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email*
          </label>
          <input
            id="email"
            {...register("email")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            Password*
          </label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-gray-700"
          >
            Confirm Password*
          </label>
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            placeholder="Enter Confirm password"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Picture Upload */}
        {/* <div className="space-y-2">
          <label
            htmlFor="pic"
            className="block text-sm font-medium text-gray-700"
          >
            Profile Picture
          </label>
          <input
            id="pic"
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp"
            // onChange={(e) => {
            //   e.preventDefault();
            //   handleProfilePicUpload(e.target.value);
            // }}
            {...register("pic")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            // placeholder="Enter Confirm password"
          /> */}
          {/* {errors.pic && (
          <p className="text-red-500 text-sm mt-1">
            {errors.pic.message}
          </p>
        )} */}
        {/* </div> */}

        <Button
          variant="contained"
          type="submit"
          className="w-full mt-6"
          sx={{ textTransform: "none", py: 1.5 }}
        >
          SignUp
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

export default Signup
