import axios from 'axios';
import React, { useState } from 'react'
import { BASE_URL } from '../utils';
import { useDispatch, useSelector } from 'react-redux';
import { addNewMessage } from '../redux/feature/selectedChatMessage';

function ChatInput() {
  const [newMessage, setNewMessage] = useState('');
  const { data } = useSelector((state: any) => state.user);
  const selectedChatUser = useSelector((state: any) => state.selectedChatUser);
  const dispatch = useDispatch();

  const handleMessageSubmission = async(e:any) => {
    if (e.key === 'Enter' && newMessage) {
      console.log("Pressed Enter")
      try {
       const config = {
         headers: {
           "Content-Type":"application/json",
           Authorization: `Bearer ${data?.token}`,
         },
        };
        const inputData = {
          chatId: selectedChatUser?._id,
          content: newMessage,
        };
        setNewMessage("");
        const response = await axios.post(`${BASE_URL}message`, inputData, config);
        if (response?.status === 200) {
          dispatch(addNewMessage(response?.data))
          console.log("SENDED")
        }
      } catch (err: any) {
        console.error("Error while submitting message", err.response);
      }
    }
  }

  const handleInputChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
    // typing indicator logic comes here
  };
  return (
    <div className='w-full border border-b-black py-1 px-4   rounded-full flex flex-row justify-between items-center overflow-hidden'>
      <input value={newMessage} onChange={handleInputChange} onKeyDown={handleMessageSubmission} placeholder='Type Something...' className='text-lg flex flex-1 border-none outline-none flex-wrap max-w-full'/>
    </div>
  )
}

export default ChatInput