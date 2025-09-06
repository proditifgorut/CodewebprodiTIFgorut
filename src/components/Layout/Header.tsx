import React from 'react';
import { Button } from '../ui/Button';
import { 
  CodeBracketIcon, 
  HeartIcon, 
  UserIcon, 
  MagnifyingGlassIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { useEditorStore } from '../../store/useEditorStore';

export const Header: React.FC = () => {
  const { createNewPen } = useEditorStore();

  return (
    <header className="bg-black text-white border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <CodeBracketIcon className="h-8 w-8 text-green-400" />
            <span className="text-xl font-bold">CodePen Clone</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Pens
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Projects
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Discover
            </a>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center bg-gray-800 rounded-lg px-3 py-2">
            <MagnifyingGlassIcon className="h-4 w-4 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search Pens..."
              className="bg-transparent text-sm placeholder-gray-400 focus:outline-none w-48"
            />
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={createNewPen}
            className="bg-green-600 hover:bg-green-700"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            New Pen
          </Button>

          <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
            <HeartIcon className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
            <UserIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};
