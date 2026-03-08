const isSameSender = (
  messages: any,
  m: any,
  i: number,
  userId: number,
): boolean => {
  return (
    i < messages.length - 1 &&
    (messages[i + 1].sender._id !== m.sender._id ||
      messages[i + 1].sender._id === undefined) &&
    messages[i].sender._id !== userId
  );
};

export default isSameSender
