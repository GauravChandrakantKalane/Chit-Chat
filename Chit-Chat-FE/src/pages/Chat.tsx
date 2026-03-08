import axios from "axios";
import { Suspense, useEffect } from "react";
import { useSelector } from "react-redux";
import TopBar from "../components/TopBar";
import Users from "../components/Users";
import ChatWindow from "../components/ChatWindow";
import { Box } from "@mui/material";

function Chat() {
  const {user} = useSelector((state:any) => state.user) 
    

  return (
    <div className="flex flex-col h-screen w-full">
      <TopBar />
      <div className="flex flex-row justify-evenly items-center my-4 w-full h-full overflow-hidden">
        <Suspense fallback="Loading....">
          <Users />
        </Suspense>
        {/* <Suspense fallback="Loading...."> */}
        {/* <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            height: "100%",
            padding: 2,
            backgroundColor: "#E8E8E8",
            borderRadius: 4,
            overflowY: "hidden",
          }} */}
         
        {/* > */}
          <ChatWindow />
        {/* </Box> */}
        {/* </Suspense> */}
      </div>
    </div>
  );
}

export default Chat
