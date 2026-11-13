import {  useRef, useEffect } from 'react'

export function useAutoScroll(chatMessages) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if(containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  return chatMessagesRef;
}