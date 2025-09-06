import React from 'react';
import { Button } from '../ui/Button';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  Squares2X2Icon,
  RectangleStackIcon,
  ArrowsPointingOutIcon
} from '@heroicons/react/24/outline';
import { useEditorStore } from '../../store/useEditorStore';
import { EditorLayout } from '../../types';

export const Toolbar: React.FC = () => {
  const { layout, setLayout, isPreviewVisible, togglePreview } = useEditorStore();

  const layoutOptions: { value: EditorLayout; icon: React.ComponentType<any>; label: string }[] = [
    { value: 'top', icon: Squares2X2Icon, label: 'Top' },
    { value: 'left', icon: RectangleStackIcon, label: 'Left' },
    { value: 'right', icon: ArrowsPointingOutIcon, label: 'Right' }
  ];

  return (
    <div className="bg-gray-800 border-b border-gray-700 px-4 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-gray-300 text-sm">Layout:</span>
          <div className="flex items-center space-x-1">
            {layoutOptions.map(({ value, icon: Icon, label }) => (
              <Button
                key={value}
                variant={layout === value ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setLayout(value)}
                className={layout === value ? '' : 'text-gray-400 hover:text-white'}
                title={`${label} Layout`}
              >
                <Icon className="h-4 w-4" />
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePreview}
            className="text-gray-400 hover:text-white"
            title={isPreviewVisible ? 'Hide Preview' : 'Show Preview'}
          >
            {isPreviewVisible ? (
              <EyeSlashIcon className="h-4 w-4" />
            ) : (
              <EyeIcon className="h-4 w-4" />
            )}
            <span className="ml-1 text-sm">Preview</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
