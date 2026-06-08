import { Box, Container, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import Login from "../components/Login";
import Signup from "../components/Signup";
import { useLocation } from "react-router";

function Auth() {
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState(location.state?.tab === "signup" ? 1 : 0);
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-[#070a13]">
      {/* Dynamic background glowing circles */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-accent-indigo/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] rounded-full bg-accent-purple/10 blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '3s' }}></div>

      <Container maxWidth="sm" className="relative z-10 flex flex-col items-center">
        {/* Header - Glassmorphic */}
        <Box className="w-full flex p-5 justify-center glass-panel rounded-2xl mb-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] animate-float">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-wider bg-gradient-to-r from-accent-teal via-accent-indigo to-accent-purple bg-clip-text text-transparent drop-shadow-sm select-none">
            Chit-Chat
          </h1>
        </Box>

        {/* Tab Card - Glassmorphic */}
        <Box className="w-full flex flex-col p-6 md:p-8 justify-center glass-panel-heavy rounded-2xl shadow-[0_12px_40px_0_rgba(0,0,0,0.5)] border border-white/10">
          <Box className="flex justify-center mb-6">
            <Tabs
              value={selectedTab}
              onChange={(_e: React.SyntheticEvent, val: number) =>
                setSelectedTab(val)
              }
              aria-label="signup login"
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                padding: "4px",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                "& .MuiTab-root": {
                  color: "#94a3b8",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  paddingLeft: "32px",
                  paddingRight: "32px",
                  minHeight: "40px",
                  textTransform: "none",
                  transition: "all 0.3s ease",
                  borderRadius: "8px",
                  "&:hover": {
                    color: "#f8fafc",
                    backgroundColor: "rgba(255, 255, 255, 0.04)"
                  }
                },
                "& .Mui-selected": {
                  color: "#ffffff !important",
                  background: "linear-gradient(135deg, var(--color-accent-teal) 0%, var(--color-accent-indigo) 100%)",
                  boxShadow: "0 4px 15px 0 rgba(38, 204, 194, 0.3)",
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

          <div className="w-full transition-all duration-300">
            {selectedTab === 0 && (
              <Box className="animate-fade-in">
                <Login />
              </Box>
            )}
            {selectedTab === 1 && (
              <Box className="animate-fade-in">
                <Signup />
              </Box>
            )}
          </div>
        </Box>
      </Container>
    </div>
  );
}

export default Auth;
