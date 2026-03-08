import { Box, Container, Tab, Tabs } from "@mui/material";
import {  useState } from "react";
import Login from "../components/Login";
import Signup from "../components/Signup";

function Auth() {
  const [selectedTab, setSelectedTab] = useState(0);
  return (
    <Container maxWidth="xl" className="justify-center">
      <Box className="flex p-3 justify-center bg-[#fff] rounded-md my-4 border border-1 w-[100%] ">
        <h1 className="text-4xl text-[#000]">Chit-Chat</h1>
      </Box>
      <Box className=" flex flex-col p-4 justify-center content-center bg-[#fff] rounded-md my-4 border border-1 w-[100%] ">
        <Box className="flex justify-center mb-8">
          <Tabs
            value={selectedTab}
            onChange={(e: React.SyntheticEvent, val: number) =>
              setSelectedTab(val)
            }
            aria-label="signup login"
            sx={{
              "& .MuiTab-root": {
                color: "#000",
                paddingLeft: "40px",
                paddingRight: "40px",
                paddingY: "1px",
              },
              "& .Mui-selected": {
                color: "#fff !important",
                backgroundColor: "#26CCC2",
                borderRadius: "4px",
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
            }}
          >
            <Tab label="Login" value={0}></Tab>
            <Tab label="Signup" value={1}></Tab>
          </Tabs>
        </Box>
        {selectedTab === 0 && (
          <Box>
            <Login/>
          </Box>
        )}
        {selectedTab === 1 && (
          <Box>
            <Signup/>
          </Box>
        )}
      </Box>
    </Container>
  );
}

export default Auth;
