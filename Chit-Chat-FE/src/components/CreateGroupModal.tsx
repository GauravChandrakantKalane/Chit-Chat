import { Box, Button, Modal } from '@mui/material'
import { useEffect, useState } from 'react'
import { BASE_URL } from '../utils';
import axios from 'axios';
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
          className="hover:scale-105 active:scale-95 transition-transform duration-300"
          sx={{
            textTransform: "none",
            background: "linear-gradient(135deg, var(--color-accent-teal) 0%, var(--color-accent-indigo) 100%)",
            borderRadius: "10px",
            fontWeight: 600,
            boxShadow: "0 2px 10px rgba(38, 204, 194, 0.15)",
            "&:hover": {
              background: "linear-gradient(135deg, var(--color-accent-indigo) 0%, var(--color-accent-purple) 100%)",
              boxShadow: "0 4px 15px rgba(99, 102, 241, 0.3)",
            }
          }}
        >
          <span className="text-xs">New Group +</span>
        </Button>
        <Modal
          open={openModal}
          onClose={() => setOpenModal(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-6 md:p-8 w-[95%] max-w-md glass-panel-heavy rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <h2 className="text-2xl font-bold text-slate-100 text-center tracking-wide mb-6">
              Create Group Chat
            </h2>
            <div className="flex flex-col space-y-4 mb-6">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Group Name</label>
                <input
                  id="groupName"
                  className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
                  placeholder="Enter group name"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Add Members</label>
                <input
                  id="search"
                  className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
                  placeholder="Search user..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Selected User */}
              {selectedUsers.length > 0 && (
                <div className="flex flex-row flex-wrap gap-1 my-1 max-h-[80px] overflow-y-auto pr-1 custom-scrollbar">
                  {selectedUsers?.map((user: User) => {
                    return (
                      <UserItem key={user?._id} user={user} allowRemoval={true} handleUserRemoval={handleUserRemoval}/>
                    );
                  })}
                </div>
              )}
              {/* Searched User */}
              {users.length > 0 && (
                <div className="flex flex-col space-y-1 mt-1 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
                  {users.map((user: User) => {
                    if (user?._id == data?._id) return;
                    return (
                      <button
                        className="flex w-full p-2.5 text-sm rounded-xl text-slate-300 hover:bg-white/5 hover:text-white hover:cursor-pointer transition-all duration-300 text-left"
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
                className="py-2.5 px-4 w-full bg-gradient-to-r from-accent-teal to-accent-indigo hover:from-accent-indigo hover:to-accent-purple rounded-xl text-sm font-semibold text-white hover:cursor-pointer hover:scale-[1.01] transition-all duration-300 shadow-md"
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
