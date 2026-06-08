import { useState } from 'react'
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from "react-hook-form"
import { Button, Snackbar } from '@mui/material';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { addUser } from '../redux/feature/userSlice';
import { BASE_URL } from '../utils';

// const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
// const ACCEPTED_IMAGE_TYPES = [
//   "image/jpeg",
//   "image/jpg",
//   "image/png",
//   "image/webp",
// ];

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
});

type SignUpFormData = z.infer<typeof signupSchema>;


function Signup() {
  const [openToast, setOpenToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigate();
    const { handleSubmit,register,formState:{errors} } = useForm<SignUpFormData>({
        resolver:zodResolver(signupSchema)
    })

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
        className="w-full max-w-md mx-auto space-y-5"
      >
        {/* Name */}
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-slate-300 tracking-wide"
          >
            Name*
          </label>
          <input
            id="text"
            {...register("name")}
            className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
            placeholder="Enter name"
          />
          {errors.name && (
            <p className="text-rose-400 text-xs font-medium mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-slate-300 tracking-wide"
          >
            Email*
          </label>
          <input
            id="email"
            {...register("email")}
            className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
            placeholder="Enter email"
          />
          {errors.email && (
            <p className="text-rose-400 text-xs font-medium mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-slate-300 tracking-wide"
          >
            Password*
          </label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
            placeholder="Enter password"
          />
          {errors.password && (
            <p className="text-rose-400 text-xs font-medium mt-1 font-medium">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-semibold text-slate-300 tracking-wide"
          >
            Confirm Password*
          </label>
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
            className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
            placeholder="Enter Confirm password"
          />
          {errors.confirmPassword && (
            <p className="text-rose-400 text-xs font-medium mt-1 font-medium">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <Button
          variant="contained"
          type="submit"
          className="w-full mt-6 hover:scale-[1.01] transition-transform duration-300"
          sx={{
            textTransform: "none",
            py: 1.5,
            borderRadius: "12px",
            background: "linear-gradient(135deg, var(--color-accent-teal) 0%, var(--color-accent-indigo) 100%)",
            fontWeight: 600,
            fontSize: "0.95rem",
            boxShadow: "0 4px 15px 0 rgba(38, 204, 194, 0.2)",
            "&:hover": {
              background: "linear-gradient(135deg, var(--color-accent-indigo) 0%, var(--color-accent-purple) 100%)",
              boxShadow: "0 4px 20px 0 rgba(99, 102, 241, 0.4)",
            }
          }}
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
