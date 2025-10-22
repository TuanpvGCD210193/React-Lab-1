import React from 'react'
function MessageList({ messages }) {
    return (
    <div className="message-list">
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  )
}

export default MessageList