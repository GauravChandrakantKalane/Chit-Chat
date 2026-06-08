import { Box } from '@mui/material'
import ChatInput from './ChatInput';
import { useSelector } from 'react-redux';
import getChatUserName from '../utils/helper/getChatName';
import ChatInfoModal from './ChatInfoModal';
import ScrollableChat from './ScrollableChat';
import { useEffect, useRef, useState } from 'react';


function ChatWindow({data, socket}:{data:any, socket:any}) {
  const  selectedChatUser = useSelector(
    (state: any) => state.selectedChatUser,
  );

  const [isPeerTyping, setIsPeerTyping] = useState(false);

  const typingRef = useRef(false);
  const typingTimeoutRef = useRef<any>(null);

  // Reset peer typing state when active chat changes
  useEffect(() => {
    setIsPeerTyping(false);
  }, [selectedChatUser?._id]);

  // Handle incoming typing/stop typing socket events
  useEffect(() => {
    if (!socket) return;

    const handleTypingEvent = (room: string) => {
      if (room === selectedChatUser?._id) {
        setIsPeerTyping(true);
      }
    };

    const handleStopTypingEvent = (room: string) => {
      if (room === selectedChatUser?._id) {
        setIsPeerTyping(false);
      }
    };

    socket.on("typing", handleTypingEvent);
    socket.on("stop typing", handleStopTypingEvent);

    return () => {
      socket.off("typing", handleTypingEvent);
      socket.off("stop typing", handleStopTypingEvent);
    };
  }, [socket, selectedChatUser?._id]);

  const handleTypingIndicator = () => {
    if (!socket) return;
    if (!typingRef.current) {
      typingRef.current = true;
      socket.emit("typing", selectedChatUser?._id);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop typing", selectedChatUser?._id);
      typingRef.current = false;
    }, 3000);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "68%",
        height: "100%",
        background: "var(--color-glass-bg)",
        backdropFilter: "blur(16px)",
        border: "1px solid var(--color-glass-border)",
        borderRadius: "24px",
        padding: 3,
        overflow: "hidden",
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
      }}
    >
      {selectedChatUser?._id ? (
        <>
          <div className="flex flex-row justify-between items-center px-4 pb-4 border-b border-white/5 mb-4 shrink-0">
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-slate-100 tracking-wide">
                {getChatUserName(selectedChatUser, false, data?._id)}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedChatUser?.isGroupChat
                  ? `${selectedChatUser.users.length} members`
                  : "Direct Message"}
              </p>
            </div>
            {selectedChatUser?.isGroupChat && <ChatInfoModal />}
          </div>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              height: "100%",
              padding: 2.5,
              justifyContent: "flex-end",
              backgroundColor: "rgba(10, 15, 30, 0.35)",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.03)",
              overflowY: "hidden",
            }}
          >
            {/* {loading && (
              <div className="w-full py-1 justify-center items-center bg-amber-400 text-center">
                {loadingMessage}
              </div>
            )} */}
            <div
              className="flex flex-col overflow-y-scroll"
              style={{ scrollbarWidth: "none" }}
            >
              {/* Messages comes here */}
              <ScrollableChat />
              {isPeerTyping && (
                <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 border border-slate-700/50 text-slate-400 rounded-2xl rounded-tl-xs w-fit my-1 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              {/* {selectedChatUserMessage.map((message:any) => {
                
              })} */}
            </div>
            <ChatInput
              socket={socket}
              handleTypingHandler={handleTypingIndicator}
            />
          </Box>
        </>
      ) : (
        <div className="h-full flex flex-col justify-center items-center gap-4 text-center select-none animate-float">
          <div className="w-16 h-16 rounded-3xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-teal shadow-inner">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8 text-accent-teal"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-2.561 3.019 4.5 4.5 0 0 0 3.636-1.585c.227-.26.549-.408.896-.407.578.002 1.154-.044 1.716-.14a7.288 7.288 0 0 0 2.56.32Z"
              />
            </svg>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-100 tracking-wide">
              Your Conversations
            </h2>
            <p className="text-sm text-slate-400 max-w-[280px]">
              Select a chat from the sidebar or search for a user to start a new
              discussion.
            </p>
          </div>
        </div>
      )}
    </Box>
  );
}

export default ChatWindow
