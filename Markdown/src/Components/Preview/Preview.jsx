import React from 'react'
import Markdown from 'react-markdown'
import './Preview.css'


export const Preview = ({ text, isPreviewFull, isSidebarOpen, onPreviewToggle }) => {
  
  const getIcon = () => {
    if (isSidebarOpen) return '/assets/icon-full-screen.svg'; 
    if (isPreviewFull) return '/assets/icon-hide-preview.svg'; 
    return '/assets/icon-show-preview.svg';
  };

  return (
    <div className="preview-container">
      <div className="preview-header">
         <p>PREVIEW</p>
        <div className="preview-toggle" onClick={onPreviewToggle}>
            <img src={getIcon()} alt="toggle preview" />
        </div>
      </div>
      
      <div className="markdown-content">
        <Markdown>{text}</Markdown>
      </div>
    </div>
  );
}