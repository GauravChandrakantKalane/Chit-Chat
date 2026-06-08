import { useSelector } from 'react-redux'
import ScrollableFeed from "react-scrollable-feed"
import isSameSender from '../utils/helper/isSameSender';
import isLastMessage from '../utils/helper/isLastMessage';
import { Avatar } from '@mui/material';
import { isSameSenderMargin } from '../utils/helper/isSameSenderMargin';
import { isSameUser } from '../utils/helper/isSameUser';

function ScrollableChat() {
    const messages = useSelector((state: any) => state.selectedChatUserMessage);
  const { data } = useSelector((state: any) => state.user);
  return (
      <ScrollableFeed>
          {
              messages && messages.length > 0 && messages.map((message: any,i:number) => {
                 const isOwnMessage = message?.sender._id === data?._id;
                 return (
                   <div className="flex items-center" key={message?._id}>
                     {(!isOwnMessage && (isSameSender(messages, message, i, data?._id) ||
                       isLastMessage(messages, i, data?._id))) && (
                       <Avatar
                         alt={message?.sender?.name}
                         sx={{
                           bgcolor: 'var(--color-accent-teal)',
                           color: '#fff',
                           marginRight: 1,
                           width: 28,
                           height: 28,
                           fontSize: 11,
                           fontWeight: 600,
                           border: '1px solid rgba(255, 255, 255, 0.05)',
                           boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)'
                         }}
                       >
                         {message?.sender?.name ? message.sender.name[0].toUpperCase() : 'U'}
                       </Avatar>
                     )}
                     <span
                       className={`${
                         isOwnMessage 
                           ? "bg-gradient-to-r from-accent-indigo to-accent-purple text-white rounded-2xl rounded-tr-xs" 
                           : "bg-slate-800 border border-slate-700/50 text-slate-100 rounded-2xl rounded-tl-xs"
                       } px-4 py-2 max-w-[75%] my-1 shadow-[0_2px_8px_rgba(0,0,0,0.15)] text-sm font-medium tracking-wide`}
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
