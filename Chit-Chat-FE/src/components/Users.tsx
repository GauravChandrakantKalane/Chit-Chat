import { Box } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils";
import UserCard from "./UserCard";
import {useDispatch, useSelector } from "react-redux";
import { selectChatUser } from "../redux/feature/selectedChatUserSlice";
import CreateGroupModal from "./CreateGroupModal";
import { addChatUser, setChatUsers } from "../redux/feature/chatUserSlice";
import type { User } from "../utils/types";
import { addAllMessages } from "../redux/feature/selectedChatMessage";

function Users() {
  const [searchInput, setSearchInput] = useState("");
  const [users, setUsers] = useState([]);
  const { data } = useSelector((state: any) => state.user);
  const selectedChatUser = useSelector((state:any) => state.selectedChatUser)
  const userInfo = localStorage.getItem("userInfo") || '';
  const userData = JSON.parse(userInfo); 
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
       }
     } catch (err) {
       console.log("Error while handling user select", err);
     }
   };

  const handleChat = (userChat:any) => {
    try {
      dispatch(selectChatUser(userChat));
      fetchAllMessages(userChat?._id);
    } catch (err: any) {
      console.log("Error while selecting chat", err);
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
      console.log("Error while fetching all messages", err);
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
          // xs:'100%',
          sm: "40%",
          md: "30%",
        }, // Using sx for MUI consistency
        height: "100%", // Take up 100% of the yellow container's height
        bgcolor: "#ffff",
        border: "1px solid #ddd",
        padding: 2,
        display: "flex", // Turn Box into a Flex container
        flexDirection: "column", // Stack items vertically
      }}
    >
      {/* Header - Fixed height */}
      <div className="md:flex flex-row justify-between items-center shrink-0">
        <div>
          <h2 className="text-lg font-bold">My Chats</h2>
        </div>
        <CreateGroupModal />
      </div>

      {/* Search - Fixed height */}
      <div className="w-full my-4 shrink-0">
        <input
          id="user"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none transition focus:ring-2 focus:ring-blue-500"
          placeholder="Search User"
        />
      </div>

      {/* User List - Flexible & Scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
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
          <p className="text-gray-400 text-center mt-4">No users found</p>
        )}
      </div>
    </Box>
  );
}

export default Users;