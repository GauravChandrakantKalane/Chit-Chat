import { useEffect } from "react";
import "./App.css";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "./redux/feature/userSlice";

function App() {
  const navigation = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const checkIsLoggedIn = async () => {
      const userInfo =  localStorage.getItem('userInfo');
      if (userInfo) {
        dispatch(addUser(JSON.parse(userInfo)));
        navigation("/chat")
      } else {
        dispatch(removeUser());
      }
    }
    checkIsLoggedIn();
  },[])
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-[#070a13]">
      {/* Background glowing particles */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-accent-teal/5 blur-[130px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full bg-accent-indigo/5 blur-[130px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '3s' }}></div>

      <div className="relative z-10 w-full max-w-xl flex flex-col items-center text-center">
        {/* Floating Logo Icon */}
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-accent-teal via-accent-indigo to-accent-purple p-0.5 shadow-2xl mb-8 animate-float">
          <div className="w-full h-full bg-[#0d111c] rounded-[22px] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 text-accent-teal animate-pulse">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-2.561 3.019 4.5 4.5 0 0 0 3.636-1.585c.227-.26.549-.408.896-.407.578.002 1.154-.044 1.716-.14a7.288 7.288 0 0 0 2.56.32Z" />
            </svg>
          </div>
        </div>

        {/* Welcome Card - Glassmorphic */}
        <div className="w-full glass-panel-heavy p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-accent-teal via-accent-indigo to-accent-purple bg-clip-text text-transparent drop-shadow-sm select-none mb-4">
            Welcome to Chit-Chat
          </h1>
          <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed max-w-md mx-auto mb-8">
            Connect instantly with friends, share media, and participate in group chats using our sleek, real-time messaging application.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
            <button
              onClick={() => navigation("/auth", { state: { tab: "login" } })}
              className="w-full sm:w-auto px-8 py-3 rounded-xl border border-slate-700/80 bg-slate-950/40 text-slate-200 hover:text-white hover:bg-white/5 hover:border-slate-500 font-semibold text-sm transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 shadow-sm"
            >
              Sign In
            </button>
            <button
              onClick={() => navigation("/auth", { state: { tab: "signup" } })}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-accent-teal to-accent-indigo hover:from-accent-indigo hover:to-accent-purple text-white font-semibold text-sm transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(38,204,194,0.2)]"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
