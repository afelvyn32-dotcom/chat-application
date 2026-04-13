import React, { useContext, useEffect } from 'react';
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';
import ConversationList from './ConversationList';
import NewChatButton from './NewChatButton';
import SidebarHeader from './SidebarHeader';
import '../../styles/sidebar.css';

const Sidebar = () => {
  const { loadConversations, conversations } = useContext(ChatContext);
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    loadConversations();
  }, []);

  return (
    <div className="sidebar">
      <SidebarHeader user={user} onLogout={logout} />
      <NewChatButton />
      <ConversationList conversations={conversations} />
    </div>
  );
};

export default Sidebar;