import React from 'react';
import { DecorativeSymbol } from './DecorativeSymbol';

interface LoaderProps {
  spiritKey?: string;
}

export const Loader: React.FC<LoaderProps> = ({ spiritKey }) => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <DecorativeSymbol spiritKey={spiritKey} className="animate-loading-sigil" />
    </div>
  );
};