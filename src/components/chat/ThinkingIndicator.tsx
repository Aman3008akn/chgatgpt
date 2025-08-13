import React from 'react';
import { Bot } from 'lucide-react';

interface ThinkingIndicatorProps {
  message?: string;
}

export const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({ 
  message = "AI is thinking..." 
}) => {
  return (
    <div className="group flex gap-4 p-6 transition-smooth bg-chat-surface">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-message-ai text-message-ai-foreground border border-sidebar-border">
        <Bot className="h-4 w-4" />
      </div>

      {/* Thinking Content */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-foreground mb-1">
          Gemini AI
        </div>
        
        {/* Thinking animation */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-200"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-400"></div>
          </div>
          <span className="text-sm text-muted-foreground animate-pulse">
            {message}
          </span>
        </div>

        {/* Optional progress bar */}
        <div className="mt-2 w-full bg-muted rounded-full h-1 overflow-hidden">
          <div className="h-full bg-primary rounded-full animate-pulse" style={{
            background: 'linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)',
            backgroundSize: '100px 100%',
            animation: 'shimmer 1.5s infinite'
          }}></div>
        </div>
      </div>
    </div>
  );
};

// Add shimmer animation to global styles
const style = document.createElement('style');
style.textContent = `
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;
document.head.appendChild(style);