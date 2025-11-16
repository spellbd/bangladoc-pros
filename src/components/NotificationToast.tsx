import React from 'react';
import { AppNotification } from '@/utils/types';
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface NotificationToastProps {
  notification: AppNotification;
  onDismiss: () => void;
}

const icons = {
  success: <CheckCircle className="h-5 w-5" />,
  error: <AlertTriangle className="h-5 w-5" />,
  info: <Info className="h-5 w-5" />,
};

const colors = {
    success: 'bg-green-500 border-green-600',
    error: 'bg-red-500 border-red-600',
    info: 'bg-blue-500 border-blue-600',
}

const NotificationToast: React.FC<NotificationToastProps> = ({ notification, onDismiss }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 5000); // Auto-dismiss after 5 seconds

    return () => {
      clearTimeout(timer);
    };
  }, [notification, onDismiss]);

  if (!notification) {
    return null;
  }

  return (
    <div 
      className={`fixed bottom-4 right-4 max-w-sm w-full p-4 rounded-lg shadow-2xl text-white flex items-center justify-between z-50 animate-fade-in-up ${colors[notification.type]}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center">
        <div className="mr-3">{icons[notification.type]}</div>
        <p className="text-sm font-medium">{notification.message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="p-1 rounded-full hover:bg-white/20 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
      <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NotificationToast;
