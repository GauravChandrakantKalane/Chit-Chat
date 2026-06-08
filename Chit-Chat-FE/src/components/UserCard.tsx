import getChatUserName from '../utils/helper/getChatName';
import type { User } from '../utils/types';
import { Avatar } from '@mui/material';

function UserCard({
  data,
  isCurrentUser,
  handleUserSelect,
  selectedUser,
  currentUser,
  isSearching,
}: {
  data: {
    name: string;
    chatName?: string;
    isGroupChat?: boolean;
    _id: string;
    email: string;
    token: string;
    isArchieved: boolean;
    updatedAt: string;
    __v: number;
    createdAt: string;
    users?: User[];
  };
  handleUserSelect: (user: any) => void;
  isCurrentUser: boolean;
  selectedUser: string;
  currentUser:string,
  isSearching: boolean;
}) {
 
  const userName = getChatUserName(data, isSearching, currentUser);
  const isSelected = data?._id === selectedUser;

  return (
    <button
      onClick={() => { handleUserSelect(data);}}
      className={`w-full p-3.5 flex flex-row items-center gap-3.5 rounded-xl hover:cursor-pointer transition-all duration-300 border border-white/5 ${
        isSelected 
          ? "bg-gradient-to-r from-accent-indigo/25 to-accent-purple/20 border-accent-indigo/40 shadow-lg" 
          : "hover:bg-white/5 border-transparent"
      }`}
    >
      <Avatar
        sx={{
          bgcolor: data?.isGroupChat 
            ? 'var(--color-accent-teal)' 
            : isSelected 
              ? 'var(--color-accent-indigo)' 
              : 'rgba(255, 255, 255, 0.08)',
          color: '#fff',
          width: 42,
          height: 42,
          fontWeight: 600,
          fontSize: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        {userName ? userName[0].toUpperCase() : 'U'}
      </Avatar>

      <div className="flex flex-col flex-1 min-w-0 text-left">
        <h1 className={`text-sm font-semibold truncate transition-colors ${isSelected ? "text-white" : "text-slate-200"}`}>
          {isSearching ? data?.name : userName}
          {isSearching && isCurrentUser ? " (You)" : ""}
        </h1>
        <p className="text-xs text-slate-400 truncate mt-0.5">
          {isSearching ? data?.email : data?.isGroupChat ? "Group Chat" : "Direct Message"}
        </p>
      </div>
    </button>
  );
}

export default UserCard;
