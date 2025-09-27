import React from 'react';

interface BadgeProps {
  text: string;
  color: 'cyan' | 'green' | 'yellow' | 'red' | 'slate';
  size?: 'sm' | 'md';
  Icon?: React.ElementType;
}

const colorClasses = {
  cyan: 'bg-cyan-900/50 text-cyan-300',
  green: 'bg-green-900/50 text-green-300',
  yellow: 'bg-yellow-900/50 text-yellow-300',
  red: 'bg-red-900/50 text-red-300',
  slate: 'bg-slate-700 text-slate-300',
};

const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm'
}

const Badge: React.FC<BadgeProps> = ({ text, color, size = 'md', Icon }) => {
  return (
    <span className={`inline-flex items-center gap-x-1.5 rounded-full font-medium ${sizeClasses[size]} ${colorClasses[color]} border border-white/10`}>
      {Icon && <Icon className="w-3 h-3" />}
      {text}
    </span>
  );
};

export default Badge;