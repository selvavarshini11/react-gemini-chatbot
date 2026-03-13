import React from 'react'
import { Alert } from 'react-bootstrap'
import './MessageList.css'

const MessageList = ({ messages }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`message-wrapper ${message.sender === 'user' ? 'user-message-wrapper' : 'bot-message-wrapper'}`}
        >
          <div className={`message-bubble ${message.sender === 'user' ? 'user-message' : 'bot-message'} ${message.isError ? 'error-message' : ''}`}>
            <div className="message-content">
              {message.sender === 'bot' && (
                <span className="message-avatar" role="img" aria-label="bot">🤖</span>
              )}
              <div className="message-text">
                <p className="mb-1">{message.text}</p>
                <small className="message-time">
                  {formatTime(message.timestamp)}
                </small>
              </div>
              {message.sender === 'user' && (
                <span className="message-avatar" role="img" aria-label="user">👤</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MessageList