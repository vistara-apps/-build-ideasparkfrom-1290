import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function Header() {
  return (
    <header className="border-b" style={{ borderColor: 'rgb(214, 220, 234)' }}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-accent">IdeaSpark</span>
            <span className="text-sm bg-accent text-white px-2 py-1 rounded-full">
              Beta
            </span>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}