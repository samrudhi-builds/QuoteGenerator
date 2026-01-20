import React from "react";

export default function Button({ children, onClick, className = "" }) {
  return (
    <button
      className={`dreamy-btn px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 shadow-md hover:scale-105 active:scale-95 transition-transform duration-200 ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
