import React from 'react'
import './Sidebar.css' 
import { Button } from "../Button/Button"; 
import { File } from "../File/File";

export const Sidebar = ({ theme, onToggleTheme }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <p id='my-documents'>MY DOCUMENTS</p>
        <Button className="new-document-btn">+ New Document</Button>
      </div>

      <div className="file-list">
        <File />
      </div>

      <div className='theme-toggle'>
          <img src='/assets/icon-light-mode.svg' alt="light" style={{ opacity: theme === 'light' ? 1 : 0.5 }} />
          
          <div id='toggle-button' onClick={onToggleTheme}>
            {/* The knob moves based on the theme class */}
            <div id="toggle" className={theme}></div>
          </div>
          
          <img src='/assets/icon-dark-mode.svg' alt="dark" style={{ opacity: theme === 'dark' ? 1 : 0.5 }} />
      </div>
    </aside>
  );
};