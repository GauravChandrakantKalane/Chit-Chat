import React from 'react'
import type { User } from '../utils/types';

function UserItem(
    {
        user,
        allowRemoval,
        handleUserRemoval,
    }: {
        user: User,
        allowRemoval:boolean,
        handleUserRemoval: (user:User)=>void
    }
) {
  return (
    <button
      key={user?._id}
      onClick={() => allowRemoval && handleUserRemoval(user)}
      className="bg-purple-500 py-1 px-2 m-2 rounded-lg hover:cursor-pointer"
    >
      <p className="text-sm text-white">{user?.name} {allowRemoval ? 'X' : ''}</p>
    </button>
  );
}

export default UserItem
