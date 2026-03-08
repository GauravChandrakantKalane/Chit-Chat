import { useEffect } from "react";
import "./App.css";
import { replace, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "./redux/feature/userSlice";

function App() {
  const navigation = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const checkIsLoggedIn = async () => {
      const userInfo =  localStorage.getItem('userInfo');
      if (userInfo) {
        dispatch(addUser(JSON.parse(userInfo)));
        navigation("/chat")
      } else {
        dispatch(removeUser());
      }
    }
    checkIsLoggedIn();
  },[])
  return (
    <>
      <h1>Hellow</h1>
    </>
  );
}

export default App;
