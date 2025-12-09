"use client";

import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "low" | "medium" | "high" | "open" | "in_progress" | "resolved" | "closed";
  className?: string;
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = "low", className = "" }) => {
  const VARIANTS: Record<string, string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
    open: "bg-blue-100 text-blue-800",
    in_progress: "bg-purple-100 text-purple-800",
    resolved: "bg-teal-100 text-teal-800",
    closed: "bg-gray-100 text-gray-800",
  };

  return (
    <span
      className={`px-2 py-1 rounded text-xs font-semibold ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
