import { Mail, Lock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import React, { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon;
}

export const DefaultInput: React.FC<InputProps> = ({ icon: Icon, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      height: '3rem',
      border: `0.0625rem solid ${isFocused ? 'var(--primary-color)' : 'var(--text-muted)'}`,
      borderRadius: '0.5rem',
      padding: '0 1rem',
      gap: '0.75rem',
      transition: 'border-color 0.2s ease'
    }}>
      <Icon size="1.25rem" color={isFocused ? 'var(--primary-color)' : 'var(--text-muted)'} />
      <input
        {...props}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-main)',
          width: '100%',
          fontSize: '1rem'
        }}
      />
    </div>
  );
};