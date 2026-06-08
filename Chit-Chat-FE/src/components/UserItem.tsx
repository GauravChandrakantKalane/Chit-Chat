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
      className={`py-1 px-2.5 m-1 rounded-xl text-xs font-semibold flex flex-row items-center gap-1.5 transition-all duration-300 cursor-pointer shadow-sm border ${
        allowRemoval 
          ? "bg-accent-purple/20 hover:bg-rose-500/20 border-accent-purple/30 hover:border-rose-500/30 text-accent-purple hover:text-rose-300" 
          : "bg-white/5 border-white/5 text-slate-300"
      }`}
    >
      <span>{user?.name}</span>
      {allowRemoval && (
        <span className="text-[10px] opacity-70 hover:opacity-100 font-bold ml-0.5">✕</span>
      )}
    </button>
  );
}

export default UserItem
