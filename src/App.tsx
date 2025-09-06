import React from 'react';
import { Header } from './components/Layout/Header';
import { Toolbar } from './components/Layout/Toolbar';
import { EditorContainer } from './components/Editor/EditorContainer';

function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <Header />
      <Toolbar />
      <div className="flex-1 min-h-0">
        <EditorContainer />
      </div>
    </div>
  );
}

export default App;
