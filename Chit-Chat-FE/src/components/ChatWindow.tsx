import { Box } from '@mui/material'
import ChatInput from './ChatInput';
import { useSelector } from 'react-redux';
import getChatUserName from '../utils/helper/getChatName';
import ChatInfoModal from './ChatInfoModal';
import {  useState } from 'react';
import ScrollableChat from './ScrollableChat';

function ChatWindow() {
  const  selectedChatUser = useSelector(
    (state: any) => state.selectedChatUser,
  );
  const selectedChatUserMessage = useSelector((state: any) => state.selectedChatUserMessage);
  const { data } = useSelector((state: any) => state.user);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  console.log("SELECTED CHAT USER MESSAGGE", selectedChatUserMessage)
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "68%",
        height: "100%", // Take up 100% of the yellow container's height
        bgcolor: "#fff",
        border: "1px solid #ddd",
        padding: 2,
        overflow:"hidden"
      }}
    >
      {selectedChatUser?._id ? (
        <>
          <div className="flex flex-row justify-between items-center px-4 py-1 0">
            <h1 className="text-xl text-black">
              {getChatUserName(selectedChatUser, false, data?._id)}
            </h1>
            {selectedChatUser?.isGroupChat && <ChatInfoModal />}
          </div>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              height: "100%",
              padding: 2,
              justifyContent: "flex-end",
              backgroundColor: "#E8E8E8",
              borderRadius: 4,
              overflowY: "hidden",
            }}
          >
            {/* {loading && (
              <div className="w-full py-1 justify-center items-center bg-amber-400 text-center">
                {loadingMessage}
              </div>
            )} */}
            <div className="flex flex-col overflow-y-scroll" style={{scrollbarWidth:"none"}}>
              {/* Messages comes here */}
              <ScrollableChat/>
              {/* {selectedChatUserMessage.map((message:any) => {
                
              })} */}
            </div>
            <ChatInput />
          </Box>
          </>
        
      ) : (
        <div className="h-full flex justify-center items-center">
          <h2 className="text-lg font-bold text-center">
            Select User to chat chatting
          </h2>
        </div>
      )}
    </Box>
  );
}

export default ChatWindow
