import React, { useContext } from 'react';
import { ChatContext } from '../../context/ChatContext';
import '../../styles/sidebar.css';

const ConversationList = ({ conversations }) => {
  const { loadConversation, deleteConversation, currentConversation } = useContext(ChatContext);

  const handleDelete = async (e, conversationId) => {
    e.stopPropagation();
    if (window.confirm('Delete this conversation?')) {
      await deleteConversation(conversationId);
    }
  };

  return (
    <div className="conversation-list">
      {conversations.map((conv) => (
        <div
          key={conv._id}
          className={`conversation-item ${currentConversation?._id === conv._id ? 'active' : ''}`}
          onClick={() => loadConversation(conv._id)}
        >
          <span className="conversation-title">{conv.title}</span>
          <button
            className="delete-btn"
            onClick={(e) => handleDelete(e, conv._id)}
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
};

export default ConversationList;