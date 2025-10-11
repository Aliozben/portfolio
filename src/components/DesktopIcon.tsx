import React from "react";

interface DesktopIconProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

export function DesktopIcon({
  icon,
  label,
  onClick,
}: Readonly<DesktopIconProps>) {
  return (
    <button
      className="flex flex-col items-center w-16 h-20 p-1 cursor-pointer select-none hover:bg-blue-600 hover:bg-opacity-30 group"
      onDoubleClick={onClick}
    >
      <div className="w-8 h-8 mb-1 flex items-center justify-center text-gray-800 group-hover:text-white">
        {icon}
      </div>
      <span className="text-xs text-center text-white font-bold leading-tight group-hover:bg-blue-600 px-1">
        {label}
      </span>
    </button>
  );
}
