import { AppBar, Box } from '@mui/material'
import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";
import Avatar from "@mui/material/Avatar";
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../redux/feature/userSlice';
import { useNavigate } from 'react-router';
import { deepOrange } from '@mui/material/colors';

function TopBar() {
    const { data, isLoggedIn } = useSelector((state:any) => state.user);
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
      <Box >
        <AppBar position="static" color="transparent">
          <div className="flex flex-row justify-between item-center px-4 py-2">
            <div>
              {data?.pic ? (
                <Avatar alt={data?.name} src={data?.pic} />
              ) : (
                <Avatar sx={{ bgcolor: deepOrange[500] }}>
                  {data?.name[0]}
                </Avatar>
              )}
            </div>
            <div className="flex flex-row items-center gap-4">
              <button>
                <NotificationsIcon fontSize="medium" />
              </button>
              <button onClick={logoutHandler}>
                <LogoutIcon fontSize="medium" />
              </button>
            </div>
          </div>
        </AppBar>
      </Box>
    );
}

export default TopBar
