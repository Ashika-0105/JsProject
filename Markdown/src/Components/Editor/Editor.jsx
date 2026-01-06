import React from 'react'
import './Editor.css'

export const Editor = ({ text, setText }) => {
  return (
    <div className="editor-container">
      <div className="editor-header">
        <p>MARKDOWN</p>
      </div>
      
      <textarea className="editor-textarea" value={text} onChange={(e) => setText(e.target.value)} />
    </div>
  )
}