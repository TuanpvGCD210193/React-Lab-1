import React, { useState } from 'react'; 
import './App.css';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import InputBar from './components/InputBar';

function App() {
  const [messages, setMessages] = useState([
    "Chào bạn, tôi có thể giúp gì?",
  ]);
  const handleSendMessage = (newMessage) => {
    setMessages([...messages, newMessage]);
  }

  return (
    <div className="App">
      <div className="unifaq-container">
        <ChatHeader /> 
        <MessageList messages={messages} />
        <InputBar onSendMessage={handleSendMessage} />
      </div>
      <hr /> 
    </div>
  );
}

export default App;