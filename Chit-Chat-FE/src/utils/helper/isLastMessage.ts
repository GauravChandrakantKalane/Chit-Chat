 const isLastMessage = (messages:any, i:number, userId:number):boolean => {
    return (
        i === messages.length - 1 && 
        messages[messages.length - 1].sender._id !== userId &&
        messages[messages.length -1].sender._id
    )
}

export default isLastMessage