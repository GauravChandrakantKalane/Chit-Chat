import { Box, Button, Modal, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils';
import axios from 'axios';
import UserCard from './UserCard';
import { useDispatch, useSelector } from 'react-redux';
import type { User } from '../utils/types';
import { addChatUser } from '../redux/feature/chatUserSlice';
import UserItem from './UserItem';


function CreateGroupModal() {
    const [openModal, setOpenModal] = useState(false);
    const [groupName, setGroupName] = useState('');
    const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const userInfo = localStorage.getItem("userInfo") || '';
    const userData = JSON.parse(userInfo); 
  const { data } = useSelector((state: any) => state.user);
  const dispatch = useDispatch();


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
    
    const handleUserSelection = (val: User) => {
        setUsers(user => user.filter((data:User)=>data?._id!=data?._id || data?._id != val?._id))
        setSelectedUsers([...selectedUsers,val])
  }
  
  const handleUserRemoval = (val:User) => {
    setUsers([val,...users])
    setSelectedUsers((user: User[]) =>
      user.filter((data: User) => data?._id != val?._id),
    );
  }

  const handleCreateGroup = async () => {
    if (!groupName) {
      return;
    } else if (selectedUsers.length < 2) {
      return;
    } else {
      // Create group
      try {
       const config = {
         headers: {
           Authorization: `Bearer ${data?.token}`,
         },
        };
        const response = await axios.post(`${BASE_URL}chats/group`, { name: groupName, users: JSON.stringify(selectedUsers.map((val: User) => val?._id))},config);
        if (response.status === 200) {
          dispatch(addChatUser(response?.data))
          setGroupName('');
          setSelectedUsers([]);
          setUsers([]);
          setOpenModal(false)
        }
      } catch (err:any) {
        console.error('Error while creating group chat',err.response)
      }
    }

  }

    useEffect(() => {
       
        let timer:any;
      if (searchQuery) {
           setUsers([]);
           timer = setTimeout(()=>fetchUsers(searchQuery),1000)
        }
        return () => clearTimeout(timer);
    },[searchQuery])

    return (
      <>
        <Button
          onClick={() => {
            setOpenModal(true);
            setSearchQuery("");
            setUsers([]);
            setSelectedUsers([]);
            setGroupName("");
          }}
          variant="contained"
          size="small"
        >
          <span className="text-xs">New Group Chat +</span>
        </Button>
        <Modal
          open={openModal}
          onClose={() => setOpenModal(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box className="bg-white absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-4">
            <h2 className="block text-xl font-medium text-gray-700 text-center">
              Create Group Chat
            </h2>
            <div className="flex-1 flex-col items-center my-4">
              <input
                id="groupName"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Group name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
              <input
                id="search"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition my-4"
                placeholder="Search user"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {/* Selected User */}
              {selectedUsers.length > 0 && (
                <div>
                  {selectedUsers?.map((user: User) => {
                    return (
                      <UserItem key={user?._id} user={user} allowRemoval={true} handleUserRemoval={handleUserRemoval}/>
                    );
                  })}
                </div>
              )}
              {/* Searched User */}
              {users.length > 0 && (
                <div className="flex-1 flex-col space-y-2mt-4">
                  {users.map((user: User) => {
                    if (user?._id == data?._id) return;
                    return (
                      <button
                        className="flex w-full p-2 rounded-lg  hover:bg-gray-400 hover:cursor-pointer hover:text-white"
                        key={user?._id}
                        onClick={() => handleUserSelection(user)}
                      >
                        {user?.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <button
                onClick={handleCreateGroup}
                className="py-1 px-2 w-full bg-blue-500 rounded-lg text-base text-white hover:cursor-pointer"
              >
                Create Group
              </button>
            </div>
          </Box>
        </Modal>
      </>
    );
}

export default CreateGroupModal
