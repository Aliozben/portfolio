"use client";
import Image from "next/image";
import {Window} from "@/components/Window";
import {JSX, useEffect, useState} from "react";
import {AboutWindow} from "@/components/AboutWindow";
import {WorkWindow} from "@/components/WorkWindow";
import {ProjectsWindow} from "@/components/ProjectsWindow";
import {ContactWindow} from "@/components/ContactWindow";
import {Taskbar} from "@/components/Taskbar";
import {DesktopIcon} from "@/components/DesktopIcon";
import {useLocale, useTranslations} from "next-intl";
import {useRouter} from "@/i18n/routing";

const windowConfigs = {
  about: {
    title: "About Me",
    component: <AboutWindow />,
    width: 500,
    height: 400,
    x: 150,
    y: 100,
    icon: (
      <Image
        src="/win95/user_program.ico"
        alt="About Me"
        width={16}
        height={16}
      />
    ),
  },
  work: {
    title: "Work Experience",
    component: <WorkWindow />,
    width: 600,
    height: 450,
    x: 200,
    y: 80,
  },
  projects: {
    title: "Projects",
    component: <ProjectsWindow />,
    width: 700,
    height: 500,
    x: 100,
    y: 60,
    icon: (
      <Image
        src="/win95/program_folder.ico"
        alt="Projects"
        width={16}
        height={16}
      />
    ),
  },
  contact: {
    title: "Contact",
    component: <ContactWindow />,
    width: 550,
    height: 400,
    x: 250,
    y: 120,
  },
  resume: {
    title: "Resume",
    component: <ContactWindow />,
    width: 550,
    height: 400,
    x: 250,
    y: 120,
    icon: (
      <Image src="/win95/text_sheet.ico" alt="Resume" width={16} height={16} />
    ),
  },
};
export type WindowType = keyof typeof windowConfigs;

export interface OpenWindow {
  id: string;
  type: WindowType;
  title: string;
  component: React.ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  icon?: JSX.Element;
  isMinimized?: boolean;
  // NEW: State for maximization
  isMaximized?: boolean;
  prevX?: number;
  prevY?: number;
  prevWidth?: number;
  prevHeight?: number;
}

export default function Home() {
  const router = useRouter();
  const locale = useLocale();
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const t = useTranslations("desktop");
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [time, setTime] = useState(new Date());
  const [welcomeVisible, setWelcomeVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const maximizeWindow = (id: string) => {
    setWindows(prev =>
      prev.map(w => {
        if (w.id !== id) return w;

        if (w.isMaximized) {
          // RESTORE: Set the window back to its previous size and position
          return {
            ...w,
            isMaximized: false,
            x: w.prevX || w.x,
            y: w.prevY || w.y,
            width: w.prevWidth || w.width,
            height: w.prevHeight || w.height,
            prevX: undefined,
            prevY: undefined,
            prevWidth: undefined,
            prevHeight: undefined,
          };
        } else {
          // MAXIMIZE: Save current state and set new state to full screen
          const taskbarHeight = 40; // Assuming your taskbar is 40px high
          return {
            ...w,
            isMaximized: true,
            prevX: w.x,
            prevY: w.y,
            prevWidth: w.width,
            prevHeight: w.height,
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight - taskbarHeight,
          };
        }
      })
    );
    setActiveWindowId(id);
  };

  const updateWindowDimensions = (
    id: string,
    newWidth: number,
    newHeight: number
  ) => {
    setWindows(prev =>
      prev.map(w =>
        w.id === id ? {...w, width: newWidth, height: newHeight} : w
      )
    );
  };

  const openWindow = (type: keyof typeof windowConfigs) => {
    const existingWindow = windows.find(w => w.type === type);
    if (existingWindow) {
      setWindows(prev =>
        prev.map(w =>
          w.id === existingWindow.id ? {...w, isMinimized: false} : w
        )
      );
      setActiveWindowId(existingWindow.id);
      return;
    }

    const config = windowConfigs[type as keyof typeof windowConfigs];
    if (config) {
      const newWindow: OpenWindow = {
        id: `${type}-${Date.now()}`,
        type,
        isMinimized: false,
        ...config,
      };

      setWindows(prev => [...prev, newWindow]);
      setActiveWindowId(newWindow.id);
    }
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      const remainingWindows = windows.filter(w => w.id !== id);
      setActiveWindowId(
        remainingWindows.length > 0
          ? remainingWindows[remainingWindows.length - 1].id
          : null
      );
    }
  };
  const updateWindowPosition = (id: string, newX: number, newY: number) => {
    setWindows(prev =>
      prev.map(w => (w.id === id ? {...w, x: newX, y: newY} : w))
    );
  };
  const minimizeWindow = (id: string) => {
    setWindows(prev =>
      prev.map(w => (w.id === id ? {...w, isMinimized: true} : w))
    );
    // After minimizing, set active window to null or the next open window
    const openWindows = windows.filter(w => w.id !== id && !w.isMinimized);
    setActiveWindowId(
      openWindows.length > 0 ? openWindows[openWindows.length - 1].id : null
    );
  };

  const focusWindow = (id: string) => {
    setWindows(prev =>
      prev.map(w => (w.id === id ? {...w, isMinimized: false} : w))
    );
    setActiveWindowId(id);
  };

  const desktopIcons = [
    {
      icon: (
        <Image
          src="/win95/user_program.ico"
          alt="About Me"
          width={24}
          height={24}
        />
      ),
      label: t("aboutMe"),
      action: () => openWindow("about"),
    },
    {
      icon: (
        <Image src="/win95/Keyboard.ico" alt="Works" width={24} height={24} />
      ),
      label: t("workExperience"),
      action: () => openWindow("work"),
    },
    {
      icon: (
        <Image
          src="/win95/program_folder.ico"
          alt="Recent Projects"
          width={24}
          height={24}
        />
      ),
      label: t("projects"),
      action: () => openWindow("projects"),
    },
    {
      icon: <Image src="/win95/Fax.ico" alt="Contact" width={24} height={24} />,
      label: t("contact"),
      action: () => openWindow("contact"),
    },
    {
      icon: (
        <Image
          src="/win95/my_computer.ico"
          alt="my Computer"
          width={24}
          height={24}
        />
      ),
      label: "My Computer",
      action: () => alert("My Computer (Demo)"),
    },
    {
      icon: (
        <Image
          src="/win95/text_sheet.ico"
          alt="Resume"
          width={24}
          height={24}
        />
      ),
      label: t("resume"),
      action: () => alert("Resume download (Demo)"),
    },
    {
      icon: (
        <Image src="/win95/Globe.ico" alt="Language" width={24} height={24} />
      ),
      label: locale === "en" ? "Türkçe" : "English",
      action: () => router.replace("", {locale: locale === "en" ? "tr" : "en"}),
    },
  ];

  return (
    <div
      className="min-h-screen bg-teal-600 relative overflow-hidden select-none"
      style={{
        backgroundImage: `
          radial-gradient(circle at 25px 25px, rgba(255,255,255,0.1) 2%, transparent 2%),
          radial-gradient(circle at 75px 75px, rgba(255,255,255,0.1) 2%, transparent 2%)
        `,
        backgroundSize: "100px 100px",
      }}
    >
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 grid grid-cols-1 gap-4 z-0">
        {desktopIcons.map((icon, index) => (
          <DesktopIcon
            key={index}
            icon={icon.icon}
            label={icon.label}
            onClick={icon.action}
          />
        ))}
      </div>

      {/* Windows */}
      {windows
        .filter(window => !window.isMinimized)
        .map(window => (
          <Window
            key={window.id}
            title={window.title}
            x={window.x}
            y={window.y}
            width={window.width}
            height={window.height}
            isActive={activeWindowId === window.id}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onMaximize={() => maximizeWindow(window.id)} // NEW PROP
            onFocus={() => focusWindow(window.id)}
            onDragEnd={(newX, newY) =>
              updateWindowPosition(window.id, newX, newY)
            }
            onResizeEnd={(newWidth, newHeight) =>
              updateWindowDimensions(window.id, newWidth, newHeight)
            }
          >
            {window.component}
          </Window>
        ))}

      {/* Welcome Message */}
      {welcomeVisible && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="bg-gray-200 border-2 border-gray-400 p-6 shadow-lg text-center"
            style={{borderStyle: "outset"}}
          >
            <h1 className="text-2xl font-bold mb-2 text-gray-800">
              {t("popupTitle")}
            </h1>
            <p className="text-sm text-gray-700 mb-4">{t("popupMessage")}</p>
            <button
              onClick={() => setWelcomeVisible(false)}
              className="px-4 py-2 bg-gray-200 border border-gray-400 text-sm font-bold hover:bg-gray-300"
              style={{borderStyle: "outset"}}
            >
              {t("start")}
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <Taskbar
        openWindows={windows}
        onOpenWindow={openWindow}
        activeWindowId={activeWindowId}
      />
    </div>
  );
}
