import { useState } from 'react'
import './App.css'
import { Sidebar } from './Components/Sidebar/Sidebar'
import { Header } from './Components/Header/Header'
import { Editor } from './Components/Editor/Editor'
import { Preview } from './Components/Preview/Preview'

function App() {
  const [theme, setTheme] = useState('dark'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPreviewFull, setIsPreviewFull] = useState(false); 
  const [markdownText, setMarkdownText] = useState("# Welcome to Markdown");

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const togglePreviewMode = () => {
    setIsPreviewFull(!isPreviewFull);
  };

  return (
    <div className={`app-container ${theme} ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      
      {isSidebarOpen && (
        <Sidebar theme={theme} onToggleTheme={toggleTheme} />
      )}

      <main className="main-content">
        <Header isSidebarOpen={isSidebarOpen} onToggle={toggleSidebar} />
        
        <div className="workspace">
          {!isPreviewFull && (
            <Editor text={markdownText} setText={setMarkdownText} />
          )}
          
          <Preview 
            text={markdownText} 
            isPreviewFull={isPreviewFull} 
            isSidebarOpen={isSidebarOpen}
            onPreviewToggle={togglePreviewMode} 
          />
        </div>
      </main>
    </div>
  );
}
export default App;