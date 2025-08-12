import React from 'react';
import { CheckCircle, X } from 'lucide-react';

interface SuccessMessageProps {
  message: string;
  onDismiss?: () => void;
  className?: string;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ message, onDismiss, className = '' }) => {
  return (
    <div className={`bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3 ${className}`}>
      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
      <span className="text-green-700 flex-1">{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-green-500 hover:text-green-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default SuccessMessage;