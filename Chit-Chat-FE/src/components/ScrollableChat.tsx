import React from 'react'
import { useSelector } from 'react-redux'
import ScrollableFeed from "react-scrollable-feed"
import isSameSender from '../utils/helper/isSameSender';
import isLastMessage from '../utils/helper/isLastMessage';
import { Avatar, styled } from '@mui/material';
import { deepOrange } from '@mui/material/colors';
import { isSameSenderMargin } from '../utils/helper/isSameSenderMargin';
import { isSameUser } from '../utils/helper/isSameUser';

function ScrollableChat() {
    const messages = useSelector((state: any) => state.selectedChatUserMessage);
    const { data } = useSelector((state: any) => state.user);
  return (
      <ScrollableFeed>
          {
              messages && messages.length > 0 && messages.map((message: any,i:number) => {
                 return (
                   <div className="flex items-center" key={message?._id}>
                     {(isSameSender(messages, message, i, data?._id) ||
                       isLastMessage(messages, i, data?._id)) && (
                       <Avatar
                         sx={{
                                bgcolor: deepOrange[500],
                                     marginRight: 1,
                                // marginBottom:2,
                                     justifyContent: "center",
                                     width: 30,
                                     height: 30,
                             fontSize:12
                         }}
                       >
                         {data?.name[0]}
                       </Avatar>
                     )}
                     <span
                       className={`${message?.sender._id === data?._id ? "bg-[#BEE3F8]" : "bg-[#B9F5D0]"} rounded-4xl px-4 py-1 max-w-['75%'] my-2`}
                       style={{
                         marginLeft: isSameSenderMargin(
                           messages,
                           message,
                           i,
                           data?._id,
                         ),
                         marginTop: isSameUser(messages, message, i)
                           ? 3
                           : 10,
                       }}
                     >
                       {message?.content}
                     </span>
                   </div>
                 );
              })
          }
    </ScrollableFeed>
  )
}

export default ScrollableChat
