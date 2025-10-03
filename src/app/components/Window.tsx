import React, {useState, useRef, useEffect} from "react";
import {Minimize2, Maximize2, X} from "lucide-react";

interface WindowProps {
  title: string;
  children: React.ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void; // New prop for Maximize/Restore
  isActive?: boolean;
  onFocus?: () => void;
  onDragEnd: (newX: number, newY: number) => void;
  onResizeEnd: (newWidth: number, newHeight: number) => void;
}

// Restricted handles for bottom and right resizing
type ResizeHandle = "bottom-right" | "bottom" | "right" | null;

export function Window({
  title,
  children,
  x,
  y,
  width,
  height,
  onClose,
  onMinimize,
  onMaximize, // Destructured
  isActive = true,
  onFocus,
  onDragEnd,
  onResizeEnd,
}: WindowProps) {
  // Drag State
  const [dragPosition, setDragPosition] = useState({x, y});
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({x: 0, y: 0});

  // Resize State
  const [resizeDimensions, setResizeDimensions] = useState({width, height});
  const [isResizing, setIsResizing] = useState(false);
  const [resizeHandle, setResizeHandle] = useState<ResizeHandle>(null);
  const [resizeStartSize, setResizeStartSize] = useState({width: 0, height: 0});
  const [resizeStartPos, setResizeStartPos] = useState({x: 0, y: 0});

  const windowRef = useRef<HTMLDivElement>(null);
  const MIN_WIDTH = 100;
  const MIN_HEIGHT = 80;

  // Determine if the window is maximized based on its dimensions matching the screen
  const isMaximized =
    x === 0 &&
    y === 0 &&
    width === window.innerWidth &&
    height === window.innerHeight - 40; // Assuming 40px taskbar

  // Sync the permanent position and dimensions from props with the temporary drag/resize state
  useEffect(() => {
    setDragPosition({x, y});
  }, [x, y]);

  useEffect(() => {
    setResizeDimensions({width, height});
  }, [width, height]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (onFocus) onFocus();
    if (isMaximized) return; // Prevent drag if maximized

    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsDragging(true);
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent, handle: ResizeHandle) => {
    e.stopPropagation(); // Prevents dragging from starting
    if (onFocus) onFocus();
    if (isMaximized) return; // Prevent resize if maximized

    setIsResizing(true);
    setResizeHandle(handle);
    setResizeStartPos({x: e.clientX, y: e.clientY});
    setResizeStartSize({
      width: resizeDimensions.width,
      height: resizeDimensions.height,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        // Dragging Logic
        const newX = Math.max(
          0,
          Math.min(window.innerWidth - width, e.clientX - dragOffset.x)
        );
        const newY = Math.max(
          0,
          Math.min(window.innerHeight - height - 40, e.clientY - dragOffset.y)
        );
        setDragPosition({x: newX, y: newY});
      }

      if (isResizing && resizeHandle) {
        const deltaX = e.clientX - resizeStartPos.x;
        const deltaY = e.clientY - resizeStartPos.y;

        let newWidth = resizeStartSize.width;
        let newHeight = resizeStartSize.height;

        // Resizing Logic (only bottom and right)
        if (resizeHandle.includes("right")) {
          newWidth = Math.max(MIN_WIDTH, resizeStartSize.width + deltaX);
        }
        if (resizeHandle.includes("bottom")) {
          newHeight = Math.max(MIN_HEIGHT, resizeStartSize.height + deltaY);
        }

        setResizeDimensions({width: newWidth, height: newHeight});
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        onDragEnd(dragPosition.x, dragPosition.y);
        setIsDragging(false);
      }
      if (isResizing) {
        // Send the final dimensions to the parent
        onResizeEnd(resizeDimensions.width, resizeDimensions.height);
        setIsResizing(false);
        setResizeHandle(null);
      }
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    isDragging,
    isResizing,
    dragOffset,
    width,
    height,
    onDragEnd,
    onResizeEnd,
    dragPosition,
    resizeDimensions,
    resizeStartPos,
    resizeStartSize,
    resizeHandle,
    x,
    y,
  ]);

  return (
    <div
      ref={windowRef}
      className={`absolute border-2 bg-gray-200 shadow-lg ${
        isActive ? "border-gray-400 z-20" : "border-gray-300 z-10"
      }`}
      style={{
        left: isDragging ? dragPosition.x : x,
        top: isDragging ? dragPosition.y : y,
        // Use temporary resize dimensions if resizing, otherwise use controlled props
        width: isResizing ? resizeDimensions.width : width,
        height: isResizing ? resizeDimensions.height : height,
        borderStyle: "outset",
        borderWidth: "2px",
      }}
      onClick={onFocus}
    >
      {/* --- Resizing Handles (Only Bottom and Right) --- */}
      {/* Do not render handles if maximized */}
      {!isMaximized && (
        <>
          {/* Bottom-Right Corner Handle */}
          <div
            className="absolute bottom-0 right-0 w-3 h-3 cursor-nwse-resize z-40"
            onMouseDown={e => handleResizeMouseDown(e, "bottom-right")}
          />

          {/* Bottom Edge Handle */}
          <div
            className="absolute bottom-0 left-0 right-3 h-2 cursor-ns-resize z-30"
            onMouseDown={e => handleResizeMouseDown(e, "bottom")}
          />

          {/* Right Edge Handle */}
          <div
            className="absolute top-0 bottom-3 right-0 w-2 cursor-ew-resize z-30"
            onMouseDown={e => handleResizeMouseDown(e, "right")}
          />
        </>
      )}

      {/* Title Bar */}
      <div
        className={`h-6 px-1 flex items-center justify-between select-none ${
          isMaximized ? "cursor-default" : "cursor-move"
        } ${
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
          {onMaximize && (
            <button
              className="w-4 h-4 mx-px bg-gray-200 border border-gray-400 flex items-center justify-center hover:bg-gray-300 text-black"
              style={{borderStyle: "outset", borderWidth: "1px"}}
              onClick={e => {
                e.stopPropagation();
                onMaximize(); // CALLS MAXIMIZE/RESTORE LOGIC IN HOME.TSX
              }}
            >
              <Maximize2 size={8} />
            </button>
          )}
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
