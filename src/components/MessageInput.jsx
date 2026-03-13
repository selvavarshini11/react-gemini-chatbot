import React, { useState } from 'react'
import { Form, InputGroup, Button, Spinner } from 'react-bootstrap'
import './MessageInput.css'

const MessageInput = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim() && !isLoading) {
      onSendMessage(message)
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          className="message-input"
        />
        <Button 
          type="submit" 
          variant="primary" 
          disabled={!message.trim() || isLoading}
          className="send-button"
        >
          {isLoading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              <span className="ms-2">Sending...</span>
            </>
          ) : (
            'Send'
          )}
        </Button>
      </InputGroup>
    </Form>
  )
}

export default MessageInput