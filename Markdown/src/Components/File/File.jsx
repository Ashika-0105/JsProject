import React from 'react'
import './File.css' 

export const File = () => {
  return (
    <div className='file-item'>
        <img src='/assets/icon-document.svg' alt="doc icon" />
        <div className="file-info">
          <p className="file-date">01 April 2022</p>
          <p className="file-name">welcome.md</p>
        </div>
    </div>
  )
}