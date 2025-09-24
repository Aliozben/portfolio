import React, {useState, useRef, useEffect} from "react";
import {Minimize2, Maximize2, X} from "lucide-react";

interface WindowProps {
  title: string;
  children: React.ReactNode;
  x: number;
  y: number;
  width?: number;
  height?: number;
  onClose?: () => void;
  onMinimize?: () => void;
  isActive?: boolean;
  onFocus?: () => void;
  onDragEnd: (newX: number, newY: number) => void;
}

export function Window({
  title,
  children,
  x,
  y,
  width = 400,
  height = 300,
  onClose,
  onMinimize,
  isActive = true,
  onFocus,
  onDragEnd,
}: WindowProps) {
  // New local state for drag position
  const [dragPosition, setDragPosition] = useState({x, y});
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({x: 0, y: 0});
  const windowRef = useRef<HTMLDivElement>(null);

  // Sync the permanent position from props with the temporary drag state
  useEffect(() => {
    setDragPosition({x, y});
  }, [x, y]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (onFocus) onFocus();
    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsDragging(true);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(
          0,
          Math.min(window.innerWidth - width, e.clientX - dragOffset.x)
        );
        const newY = Math.max(
          0,
          Math.min(window.innerHeight - height - 40, e.clientY - dragOffset.y)
        );
        // Update the local drag position
        setDragPosition({x: newX, y: newY});
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        // Send the final drag position to the parent
        onDragEnd(dragPosition.x, dragPosition.y);
        setIsDragging(false);
      }
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset, width, height, onDragEnd, dragPosition]);

  return (
    <div
      ref={windowRef}
      className={`absolute border-2 bg-gray-200 shadow-lg ${
        isActive ? "border-gray-400 z-20" : "border-gray-300 z-10"
      }`}
      style={{
        // Use the local dragPosition for movement, and fall back to props
        left: isDragging ? dragPosition.x : x,
        top: isDragging ? dragPosition.y : y,
        width,
        height,
        borderStyle: "outset",
        borderWidth: "2px",
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className={`h-6 px-1 flex items-center justify-between cursor-move select-none ${
          isActive
            ? "bg-gradient-to-r from-blue-600 to-blue-800 text-white"
            : "bg-gradient-to-r from-gray-400 to-gray-600 text-gray-200"
        }`}
        onMouseDown={handleMouseDown}
      >
        <span className="text-xs font-bold truncate">{title}</span>
        <div className="flex">
          {onMinimize && (
            <button
              className="w-4 h-4 mx-px bg-gray-200 border border-gray-400 flex items-center justify-center hover:bg-gray-300 text-black"
              style={{borderStyle: "outset", borderWidth: "1px"}}
              onClick={e => {
                e.stopPropagation();
                onMinimize();
              }}
            >
              -
            </button>
          )}
          <button
            className="w-4 h-4 mx-px bg-gray-200 border border-gray-400 flex items-center justify-center hover:bg-gray-300 text-black"
            style={{borderStyle: "outset", borderWidth: "1px"}}
          >
            <Maximize2 size={8} />
          </button>
          {onClose && (
            <button
              className="w-4 h-4 mx-px bg-gray-200 border border-gray-400 flex items-center justify-center hover:bg-gray-300 text-black"
              style={{borderStyle: "outset", borderWidth: "1px"}}
              onClick={e => {
                e.stopPropagation();
                onClose();
              }}
            >
              <X size={8} />
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div
        className="h-full p-2 overflow-auto bg-gray-200"
        style={{height: "calc(100% - 24px)"}}
      >
        {children}
      </div>
    </div>
  );
}
