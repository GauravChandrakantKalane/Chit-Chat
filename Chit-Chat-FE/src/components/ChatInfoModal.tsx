import { useEffect, useState } from 'react'
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Box, Modal } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import UserItem from './UserItem';
import type { User } from '../utils/types';
import axios from 'axios';
import { BASE_URL } from '../utils';
import { selectChatUser } from '../redux/feature/selectedChatUserSlice';
import { setChatUsers } from '../redux/feature/chatUserSlice';
import EditIcon from "@mui/icons-material/Edit";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import UserCard from './UserCard';

function ChatInfoModal() {
    const [openModal, setOpenModal] = useState(false);
    const [editGroupName, setEditGroupName] = useState(false);
    const [addUserinGroup, setAddUserinGroup] = useState(false);
    const selectedChatUser = useSelector((state: any) => state.selectedChatUser);
    const [searchQuery, setSearchQuery] = useState('');
    const [groupName, setGroupName] = useState('');
    const [users, setUsers] = useState([]);
    const { data } = useSelector((state: any) => state.user);
    const dispatch = useDispatch();

    const fetchChatUsers = async () => {
         try {
           const config = {
             headers: {
               Authorization: `Bearer ${data?.token}`,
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
    
    const handleUserSelect = async (user: any) => {
const isUserAlreadyInGroup = selectedChatUser.users.some(
  (val: User) => val?._id === user?._id,
);

// Fix 2: Return early if user is already in the group
if (isUserAlreadyInGroup) {
  return;
}         try {
           const config = {
             headers: {
               "Content-Type": "application/json",
               Authorization: `Bearer ${data?.token}`,
             },
             };
           const response = await axios.put(
             `${BASE_URL}chats/groupAdd`,
             {chatId:selectedChatUser?._id, userId: user?._id },
             config,
           );
    if (response?.status === 200) {
        fetchChatUsers();
                 setUsers([]);
        setAddUserinGroup(false);
        setSearchQuery('');
        setOpenModal(false);
            //  dispatch(selectChatUser(response?.data));
           }
         } catch (err) {
           console.error("Error while adding user in group", err);
         }
       };
    

    const handleUserRemoval = async(user: User) => { 
        try {
            const config = {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${data?.token}`,
              },
            };
            const response = await axios.put(`${BASE_URL}chats/groupremove`, { chatId: selectedChatUser?._id, userId: user?._id }, config);
            if (response?.status === 200) {
                setOpenModal(false)
            }
        } catch (err: any) {
            console.error("Error while removing from group",err)
        }
    }
    const handleUpdateGroupName = async(name:string) => {
        if (!name) {
            return;
        }
        try {
            const config = {
              headers: {
                Authorization: `Bearer ${data?.token}`,
              },
            };
            const response = await axios.put(`${BASE_URL}chats/group`, { chatId: selectedChatUser?._id, name }, config);
            if (response.status === 200) {
                dispatch(selectChatUser(response?.data));
                fetchChatUsers();
                setGroupName('');
                setEditGroupName(false);
                setOpenModal(false);
            }
        } catch (err: any) {
            console.error("Error while updating Group Name", err);
        }
    }

    const fetchUsers = async (searchvalue: string) => {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${data?.token}`,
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
    

     useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery) {
                fetchUsers(searchQuery);
            }
        }, 1000);
    
        return () => clearTimeout(timer);
      }, [searchQuery]);
  return (
    <div>
      <button
        className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-accent-teal hover:scale-105 active:scale-95 text-slate-300 transition-all duration-300 cursor-pointer shadow-sm"
        onClick={() => setOpenModal(true)}
      >
        <VisibilityIcon fontSize="medium" />
      </button>
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-6 md:p-8 w-[95%] max-w-md glass-panel-heavy rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col">
          <div className="flex flex-row justify-center items-center gap-2 mb-4">
            <h2 className="text-2xl font-bold text-slate-100 text-center tracking-wide">
              {selectedChatUser?.chatName}
            </h2>
            {data?._id === selectedChatUser?.groupAdmin?._id && (
              <button
                className="hover:cursor-pointer text-slate-400 hover:text-accent-teal transition-colors"
                onClick={() => setEditGroupName(!editGroupName)}
              >
                <EditIcon fontSize="small" />
              </button>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1 mb-2 block">Group Members</label>
            <div className="flex flex-row flex-wrap items-center gap-1 my-2">
              {selectedChatUser?.users.length > 0 &&
                              selectedChatUser?.users.map((user: User) => {
                                  if (user?._id === data?._id) return;
                  return (
                    <UserItem
                      key={user?._id}
                      user={user}
                      allowRemoval={
                        data?._id === selectedChatUser?.groupAdmin?._id
                      }
                      handleUserRemoval={handleUserRemoval}
                    />
                  );
                })}
                  {data?._id === selectedChatUser?.groupAdmin?._id && (
                    <button 
                      className="text-accent-teal hover:text-teal-400 hover:scale-105 active:scale-95 transition-all duration-300 ml-2 cursor-pointer" 
                      onClick={() => setAddUserinGroup(true)}
                    >
                      <AddCircleIcon fontSize="medium" />
                    </button>
                  )}
            </div>
            {data?._id === selectedChatUser?.groupAdmin?._id &&
              editGroupName && (
                <div className="flex w-full flex-row justify-between items-center gap-3 mt-4">
                  <input
                    id="groupName"
                    className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner"
                    placeholder="Update Group name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  />
                  <button
                    className="hover:cursor-pointer py-2.5 px-4 rounded-xl text-white bg-gradient-to-r from-accent-teal to-accent-indigo hover:scale-[1.01] transition-all font-semibold text-sm shadow-md shrink-0"
                    onClick={() => handleUpdateGroupName(groupName)}
                  >
                    Update
                  </button>
                </div>
              )}
            {data?._id === selectedChatUser?.groupAdmin?._id &&
              addUserinGroup && (
                <div className="flex flex-col w-full mt-4">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1 block">Add New Member</label>
                  <input
                    id="search"
                    className="w-full px-4 py-2.5 bg-slate-950/45 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-accent-teal/80 focus:border-transparent outline-none transition-all duration-300 text-slate-100 placeholder-slate-500 shadow-inner my-2"
                    placeholder="Search user..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                              
                  <div className="overflow-y-auto pr-1 max-h-[160px] custom-scrollbar space-y-1.5 mt-2">
                    {searchQuery &&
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
                  </div>
                </div>
              )}
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default ChatInfoModal
