import { Box } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils";
import UserCard from "./UserCard";
import {useDispatch, useSelector } from "react-redux";
import { selectChatUser } from "../redux/feature/selectedChatUserSlice";
import CreateGroupModal from "./CreateGroupModal";
import { setChatUsers } from "../redux/feature/chatUserSlice";
import type { User } from "../utils/types";
import { addAllMessages } from "../redux/feature/selectedChatMessage";

function Users({socket}:{socket:any}) {
  const [searchInput, setSearchInput] = useState("");
  const [users, setUsers] = useState([]);
  const { data } = useSelector((state: any) => state.user);
  const selectedChatUser = useSelector((state:any) => state.selectedChatUser)
  const userInfo = localStorage.getItem("userInfo") || '';
  const userData = userInfo ? JSON.parse(userInfo) : null; 
  const dispatch = useDispatch();
  const chatUser =  useSelector((state:any) => state.chatUser)

   const handleUserSelect = async (user:any) => {
     try {
       const config = {
         headers: {
           "Content-Type": "Application/JSON",
           Authorization: `Bearer ${data?.token}`,
         },
       };
       const response = await axios.post(
         `${BASE_URL}chats`,
         { userId:user?._id },
         config,
       );
       if (response?.status === 200) {
         dispatch(selectChatUser(response?.data));
         fetchAllMessages(response?.data?._id);
         if (socket) {
           socket.emit("join chat", response?.data?._id);
         }
       }
     } catch (err) {
       console.error("Error while handling user select", err);
     }
   };

  const handleChat = (userChat:any) => {
    try {
      dispatch(selectChatUser(userChat));
      fetchAllMessages(userChat?._id);
      if (socket) {
        socket.emit("join chat", userChat?._id);
      }
    } catch (err: any) {
      console.error("Error while selecting chat", err);
    }
  }

  const fetchAllMessages = async (id: string) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${data?.token}`
        }
      }
      const response = await axios.get(`${BASE_URL}message/${id}`, config);
      if (response?.status === 200) {
        dispatch(addAllMessages(response?.data))
      }
    } catch (err) {
      console.error("Error while fetching all messages", err);
    }
  }
  
  const fetchUsers = async (searchvalue: string) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${userData?.token}`,
        },
      };
      const response = await axios.get(
        `${BASE_URL}user?search=${searchvalue}`,
        config
      );
      setUsers(response.data);
    } catch (err) {
      console.error("Error while fetching users", err);
    }
  };

   const fetchChatUsers = async () => {
     try {
       const config = {
         headers: {
           Authorization: `Bearer ${userData?.token}`,
         },
       };
       const response = await axios.get(
         `${BASE_URL}chats`,
         config,
       );
       dispatch(setChatUsers(response.data));
     } catch (err) {
       console.error("Error while fetching chat users", err);
     }
   };

  // Debounce using useEffect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput) {
      fetchUsers(searchInput);
      } else {
      fetchChatUsers();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchInput]);

  return (
    <Box
      sx={{
        width: {
          xs: "100%",
          sm: "40%",
          md: "30%",
        },
        height: "100%",
        background: "var(--color-glass-bg)",
        backdropFilter: "blur(16px)",
        border: "1px solid var(--color-glass-border)",
        borderRadius: "24px",
        padding: 3,
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
      }}
    >
      {/* Header - Fixed height */}
      <div className="flex flex-row justify-between items-center shrink-0 mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 tracking-wide">My Chats</h2>
        </div>
        <CreateGroupModal />
      </div>

      {/* Search - Fixed height */}
      <div className="w-full mb-4 shrink-0">
        <input
          id="user"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
          placeholder="Search users..."
        />
      </div>

      {/* User List - Flexible & Scrollable */}
      <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2">
        {searchInput &&
          users.map((user: User) => {
            let isCurrent = user?._id == data?._id ? true : false;
            return (
              <UserCard
                key={user?._id}
                data={user}
                handleUserSelect={handleUserSelect}
                isCurrentUser={isCurrent}
                currentUser={data?._id}
                selectedUser={selectedChatUser?._id}
                isSearching={true}
              />
            );
          })}

        {!searchInput &&
          chatUser?.length > 0 && chatUser.map((user: User) => {
          
            let isCurrent = user?._id == data?._id ? true : false;
            return (
              <UserCard
                key={user?._id}
                data={user}
                handleUserSelect={handleChat}
                isCurrentUser={isCurrent}
                currentUser={data?._id}
                selectedUser={selectedChatUser?._id}
                isSearching={false}
              />
            );
          })}

        {users.length === 0 && searchInput && (
          <p className="text-slate-500 text-center mt-6 text-sm font-medium">No users found</p>
        )}
      </div>
    </Box>
  );
}

export default Users;