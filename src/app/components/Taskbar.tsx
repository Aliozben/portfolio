import React, {useState} from "react";
import {User, Folder, Mail, Award, FileText} from "lucide-react";
import {OpenWindow} from "../(app)/page";
import Image from "next/image";

interface TaskbarProps {
  openWindows: OpenWindow[];
  onOpenWindow: (windowType: string) => void;
  activeWindowId?: string | null;
}

export function Taskbar({
  openWindows,
  onOpenWindow,
  activeWindowId,
}: Readonly<TaskbarProps>) {
  const [showStartMenu, setShowStartMenu] = useState(false);

  const menuItems = [
    {
      icon: <User size={16} />,
      label: "About Me",
      action: () => onOpenWindow("about"),
    },
    {
      icon: <Award size={16} />,
      label: "Skills",
      action: () => onOpenWindow("skills"),
    },
    {
      icon: <Folder size={16} />,
      label: "Projects",
      action: () => onOpenWindow("projects"),
    },
    {
      icon: <Mail size={16} />,
      label: "Contact",
      action: () => onOpenWindow("contact"),
    },
    {
      icon: <FileText size={16} />,
      label: "Resume",
      action: () => window.open("/resume.pdf", "_blank"),
    },
  ];

  return (
    <>
      {showStartMenu && (
        <button
          className="fixed inset-0 z-30"
          onClick={() => setShowStartMenu(false)}
        >
          <button
            className="absolute bottom-8 left-0 w-48 bg-gray-200 border-2 border-gray-400 shadow-lg"
            style={{borderStyle: "outset"}}
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-gray-600 to-gray-800 text-white p-2 text-sm font-bold">
              Developer Portfolio
            </div>
            {menuItems.map(item => (
              <button
                key={item.label}
                className="flex items-center px-3 py-2 hover:bg-blue-600 hover:text-white cursor-pointer text-sm w-full text-left"
                onClick={() => {
                  item.action();
                  setShowStartMenu(false);
                }}
                aria-label={item.label}
                type="button"
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </button>
        </button>
      )}

      <div className="fixed bottom-0 left-0 right-0 h-8 bg-gray-300 border-t-2 border-gray-400 flex items-center px-1 z-40">
        <button
          className="h-6 px-3 bg-gray-200 border border-gray-400 text-xs font-bold flex items-center hover:bg-gray-300 gap-1"
          style={{borderStyle: showStartMenu ? "inset" : "outset"}}
          onClick={() => setShowStartMenu(!showStartMenu)}
        >
          <Image
            src="/win95/windows.ico"
            width={18}
            height={18}
            alt="windows"
          />{" "}
          Start
        </button>

        <div className="flex-1 flex mx-2">
          {openWindows.map(window => (
            <button
              key={window.id}
              className={` flex items-center text-black gap-1 px-2 py-1 text-xs font-sans
        border-2 min-w-0 max-w-48
        ${
          activeWindowId === window.id
            ? "border-gray-800 border-t-gray-400 border-l-gray-400 bg-gray-300 font-bold"
            : "border-gray-100 border-b-gray-800 border-r-gray-800 bg-gray-200 hover:bg-gray-100"
        }
        transition-colors duration-75
      `}
              style={{borderStyle: "outset"}}
              type="button"
              tabIndex={0}
              aria-label={`Open ${window.title} window`}
              onClick={() => onOpenWindow(window.type)}
            >
              {window.icon} {window.title}
            </button>
          ))}
        </div>

        <div className="flex items-center">
          <div className="text-xs px-2 border-l border-gray-400 border-r bg-gray-300">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    </>
  );
}
