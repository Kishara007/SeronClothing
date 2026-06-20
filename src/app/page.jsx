"use client";

import React from 'react';
import dynamic from 'next/dynamic';

const Overlay = dynamic(() => import('../components/Overlay'), { ssr: false });

export default function Home() {
  return (
    <main className="isolate w-full min-h-screen bg-black text-white selection:bg-white selection:text-black font-['Inter'] relative overflow-hidden">
      <Overlay />
    </main>
  );
}
