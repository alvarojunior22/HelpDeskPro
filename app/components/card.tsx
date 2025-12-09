"use client";

import React from "react";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;  
};

export const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => {
  return (
    <div
      className={`border rounded p-4 shadow-sm bg-white ${className}`}
      onClick={onClick}  
    >
      {children}
    </div>
  );
};
