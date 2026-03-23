import React, { useState, useRef } from 'react';

export default function App() {
  const [status, setStatus] = useState('waiting'); // waiting, ready, result
  const [time, setTime] = useState(0);
  const startTime = useRef(0);
  const timerRef = useRef(null);

  const startTest = () => {
    setStatus('ready');
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2-5 soniya kutish
    timerRef.current = setTimeout(() => {
      setStatus('go');
      startTime.current = Date.now();
    }, delay);
  };

  const handleClick = () => {
    if (status === 'ready') {
      clearTimeout(timerRef.current);
      alert("Shoshilmang! Rang o'zgarganda bosing.");
      setStatus('waiting');
    } else if (status === 'go') {
      setTime(Date.now() - startTime.current);
      setStatus('result');
    }
  };

  return (
    <div onClick={status === 'waiting' ? null : handleClick} 
         className={`min-h-screen flex flex-col items-center justify-center transition-all duration-150 cursor-pointer
         ${status === 'waiting' ? 'bg-slate-900' : status === 'ready' ? 'bg-red-600' : status === 'go' ? 'bg-emerald-500' : 'bg-indigo-900'}`}>
      
      <div className="text-center p-1