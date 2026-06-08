import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";
import Avatar from "@mui/material/Avatar";
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../redux/feature/userSlice';
import { useNavigate } from 'react-router';

function TopBar() {
    const { data } = useSelector((state:any) => state.user);
    const dispatch = useDispatch();
  const navigation = useNavigate();
  
  const logoutHandler = async() => {
    dispatch(removeUser());
     localStorage.removeItem('userInfo');
    navigation("/")
  }

  useEffect(() => {
        const isUserLoggedIn = async () => {
          try {
                const data =  localStorage.getItem('userInfo');
            if (data) {
                  
                    dispatch(addUser(JSON.parse(data)));
                } else {
                    navigation("/")
                }
            } catch (err: any) {
                console.error(err.response)
            }
        }
        isUserLoggedIn();
    },[])
    return (
      <div className="w-full glass-panel px-6 py-3.5 rounded-2xl flex flex-row justify-between items-center shadow-[0_8px_32px_0_rgba(0,0,0,0.25)] border border-white/5">
        <div className="flex flex-row items-center gap-3">
          {data?.pic ? (
            <Avatar 
              alt={data?.name} 
              src={data?.pic} 
              className="border border-white/10 shadow-sm"
              sx={{ width: 40, height: 40 }}
            />
          ) : (
            <Avatar 
              className="border border-white/10 shadow-sm"
              sx={{ 
                bgcolor: 'var(--color-accent-indigo)', 
                color: '#fff',
                width: 40, 
                height: 40,
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
            >
              {data?.name ? data.name[0].toUpperCase() : 'U'}
            </Avatar>
          )}
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium">Logged in as</span>
            <span className="text-sm font-semibold text-slate-200">{data?.name || "User"}</span>
          </div>
        </div>

        <div className="flex flex-row items-center gap-4">
          <button className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-accent-teal hover:scale-105 active:scale-95 text-slate-300 transition-all duration-300 cursor-pointer shadow-sm">
            <NotificationsIcon fontSize="medium" />
          </button>
          <button 
            onClick={logoutHandler} 
            className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/10 hover:bg-rose-500/20 hover:border-rose-500/25 hover:text-rose-400 hover:scale-105 active:scale-95 text-rose-300 transition-all duration-300 cursor-pointer shadow-sm"
          >
            <LogoutIcon fontSize="medium" />
          </button>
        </div>
      </div>
    );
}

export default TopBar
