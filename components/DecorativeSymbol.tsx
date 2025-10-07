import React from 'react';
import { SpiritSigil } from './SpiritSigil';

interface DecorativeSymbolProps {
  spiritKey?: string;
  className?: string;
}

export const DecorativeSymbol: React.FC<DecorativeSymbolProps> = ({ spiritKey, className }) => {
  const combinedClassName = `w-12 h-12 text-yellow-400 ${className || ''}`;
  return (
    <SpiritSigil 
      spiritKey={spiritKey || 'default'} 
      className={combinedClassName.trim()}
    />
  );
};