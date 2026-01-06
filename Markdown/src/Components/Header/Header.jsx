import React from 'react'
import './Header.css'

export const Header = ({ isSidebarOpen, onToggle }) => {
  return (
    <header className="main-header">
      {/* Container for everything on the Left */}
      <div className="header-left">
        <div id="close" onClick={onToggle}>
          <img src={isSidebarOpen ? '/assets/icon-close.svg' : '/assets/icon-menu.svg'} alt="toggle" />
        </div>
        <div className="logo">
           <img src='/assets/logo.svg' alt="logo" />
        </div>
        <div className="separator"></div>
        <div className="document-info">
          <img src='/assets/icon-document.svg' alt="doc" />
          <div className="document-text">
            <p className="doc-label">Document Name</p>
            <p className="doc-name">welcome.md</p>
          </div>
        </div>
      </div>
      
      {/* Container for everything on the Right */}
      <div className="header-right">
         <button className="delete-btn">
            <img src='/assets/icon-delete.svg' alt="delete" />
         </button>
         <button className="save-btn">
            <img src='/assets/icon-save.svg' alt="save" />
            <span>Save Changes</span>
         </button>
      </div>
    </header>
  )
}