import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import dayjs from 'dayjs';
import LoadingGif from '../assets/loading-spinner.gif';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function handleKeyDown(event) {
    if(event.key === 'Enter') {
      sendMessage();
    } if (event.key === 'Escape') {
      setInputText('');
    }
  }

  async function sendMessage() {
    if(isLoading || inputText === '') {
      return;
    }

    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages, // creates a copy of chatMessage
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      },
    ];

    const loadingMessages = [
      ...newChatMessages,
      {
        message: <img src={LoadingGif}
        style={{ height: '40px', margin: '-15px'}} />,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ];

    setChatMessages(loadingMessages);
    
    setInputText('');

    const response = await Chatbot.getResponseAsync(inputText);
      setChatMessages([
      ...newChatMessages, // creates a copy of chatMessage
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      } 
    ]);

    setIsLoading(false);
  }

  return (
    <div className="chat-input-container">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={handleKeyDown}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        disabled={isLoading || inputText === ''}
        className="send-button"
      >Send</button>
      <button
        onClick={() => setChatMessages([])}
        className="clear-button"
      >Clear</button>
    </div>
  );
}