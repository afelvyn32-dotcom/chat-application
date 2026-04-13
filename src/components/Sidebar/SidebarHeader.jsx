import React from 'react';
import '../../styles/sidebar.css';

const SidebarHeader = ({ user, onLogout }) => {
  return (
    <div className="sidebar-header">
      <div className="user-info">
        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="user-details">
          <div className="user-name">{user?.name}</div>
          <div className="user-email">{user?.email}</div>
        </div>
      </div>
      <button onClick={onLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
};

export default SidebarHeader;