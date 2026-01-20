import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div
      className={`dreamy-card shadow-lg rounded-xl p-8 bg-white bg-opacity-30 backdrop-blur-lg border border-white border-opacity-20 ${className}`}
      style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)" }}
    >
      {children}
    </div>
  );
}
