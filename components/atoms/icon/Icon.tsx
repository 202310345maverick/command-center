import React from 'react';

interface IconProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  // Simple icon implementation - you can replace with your actual icon library
  const renderIcon = () => {
    const icons: Record<string, string> = {
      alert: '⚠️',
      user: '👤',
      map: '🗺️',
      chart: '📊',
      settings: '⚙️',
      search: '🔍',
      weather: '🌤️',
      personnel: '👥',
      operations: '🚨',
    };

    return icons[name] || '❓';
  };

  return (
    <span className={`inline-block ${sizeClasses[size]} ${className}`}>
      {renderIcon()}
    </span>
  );
};