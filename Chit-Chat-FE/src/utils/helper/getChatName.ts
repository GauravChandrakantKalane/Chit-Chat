import type { User } from "../types";

 const getChatUserName = (data:any, isSearching:boolean = false, currentUser:string): string => {
  if (isSearching && isSearching) {
    return data.name || "";
  }

  if (data.isGroupChat) {
    return data.chatName || "";
  }

  const otherUser = data.users?.find((user:any) => user._id !== currentUser);
  return otherUser?.name || "";
};

export default getChatUserName