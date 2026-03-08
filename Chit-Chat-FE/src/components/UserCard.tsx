import getChatUserName from '../utils/helper/getChatName';
import type { User } from '../utils/types';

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
 
  const userName = getChatUserName(data,isSearching,currentUser);

  return (
    <button
      onClick={() => { handleUserSelect(data);}}
      className={`w-full p-8 flex-row justify-between items-center rounded-md hover:cursor-pointer ${data?._id === selectedUser ? "bg-green-500" : "hover:bg-gray-200 "}`}
    >
      {isSearching && (
        <h1 className="text-base  text-left">
          {data?.name} {isCurrentUser ? `(You)` : ""}
        </h1>
      )}
      {!isSearching && userName && (
        <h1 className="text-base text-left">{userName}</h1>
      )}
    </button>
  );
}

export default UserCard
