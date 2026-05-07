import React from 'react';

const ChatPanel = ({ messages = [], onSendMessage }) => {
  const handleSend = (e) => {
    e.preventDefault();
    const message = e.target.elements.message.value.trim();
    if (message) {
      onSendMessage(message);
      e.target.reset();
    }
  };

  return (
    <section className="chat-panel">
      <h2>Chat</h2>
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend}>
        <input type="text" name="message" placeholder="Type your message here..." />
        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default ChatPanel;