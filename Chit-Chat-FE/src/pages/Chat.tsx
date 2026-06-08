import { Suspense, useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import Users from "../components/Users";
import ChatWindow from "../components/ChatWindow";
import io from "socket.io-client";
import { useSelector } from "react-redux";

const ENDPOINT = "http://localhost:8000";
function Chat() {
  const [socket, setSocket] = useState<any>(null);
  const { data } = useSelector((state: any) => state.user);

  useEffect(() => {
    const socketInstance = io(ENDPOINT);
    setSocket(socketInstance);
    socketInstance.emit("setup", data);

    return () => {
      socketInstance.disconnect();
    };
  }, [data]);
  
   
  return (
    <div className="flex flex-col h-screen w-full p-4 md:p-6 overflow-hidden bg-[#070a13] relative">
      {/* Background radial backlight */}
      <div className="absolute top-0 right-1/4 w-[40rem] h-[40rem] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-1/4 w-[35rem] h-[35rem] rounded-full bg-accent-purple/5 blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 flex flex-col h-full w-full gap-4">
        <TopBar />
        <div className="flex flex-row w-full flex-1 min-h-0 overflow-hidden gap-4 md:gap-6">
          <Suspense fallback={
            <div className="w-[30%] h-full flex items-center justify-center glass-panel rounded-2xl">
              <span className="text-slate-400 font-medium animate-pulse">Loading Chats...</span>
            </div>
          }>
            <Users socket={socket} />
          </Suspense>
          <ChatWindow data={data} socket={socket} />
        </div>
      </div>
    </div>
  );
}

export default Chat
