import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="mb-6 rounded-xl border shadow-sm" style={{ background: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", borderColor: "#334155" }}>
      <div className="px-6 py-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: "#F7FAFC" }}>{title}</h1>
        <p className="mt-1 text-sm sm:text-base" style={{ color: "#E2E8F0" }}>{subtitle}</p>
      </div>
    </div>
  );
}