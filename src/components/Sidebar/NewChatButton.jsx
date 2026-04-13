import React, { useContext } from 'react';
import { ChatContext } from '../../context/ChatContext';
import Button from '../Common/Button';
import '../../styles/sidebar.css';

const NewChatButton = () => {
  const { newConversation } = useContext(ChatContext);

  return (
    <div className="new-chat-button">
      <Button onClick={newConversation} className="new-chat-btn">
        + New Chat
      </Button>
    </div>
  );
};

export default NewChatButton;