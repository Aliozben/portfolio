// src/context/CMSDataContext.tsx
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
  ReactNode,
} from "react";
import {AboutContact, Project, Work} from "@/payload-types";
import {getProjects} from "@/actions/getProjects";
import {getWorkExperience} from "@/actions/getWorkEx";
import {TypedLocale} from "payload";
import {getAboutContact} from "@/actions/getAboutContact";

interface CMSData {
  projects: Project[];
  works: Work[];
  aboutContact: AboutContact | null;
}

interface CMSDataContextValue {
  data: CMSData;
  isLoading: {[key: string]: boolean};

  refetchProjects: () => Promise<void>;
  refetchWorks: () => Promise<void>;
}

const initialContextValue: CMSDataContextValue = {
  data: {projects: [], works: [], aboutContact: null},
  isLoading: {},
  refetchProjects: async () => {},
  refetchWorks: async () => {},
};

const CMSDataContext = createContext<CMSDataContextValue>(initialContextValue);

export const useCMSData = () => useContext(CMSDataContext);

interface CMSDataProviderProps {
  children: ReactNode;
  locale: TypedLocale;
}

export function CMSDataProvider({
  children,
  locale,
}: Readonly<CMSDataProviderProps>) {
  const [data, setData] = useState<CMSData>(initialContextValue.data);
  const [isLoading, setIsLoading] = useState<{[key: string]: boolean}>({});

  const fetchData = useCallback(
    async <K extends keyof CMSData>(
      key: K,
      fetcher: (locale: TypedLocale) => Promise<CMSData[K]>
    ) => {
      const current = data[key];
      const hasData =
        (Array.isArray(current) && current.length > 0) ||
        (current && !Array.isArray(current));
      if (hasData) return;
      if (isLoading[key as string]) return;

      setIsLoading(prev => ({...prev, [key]: true}));
      try {
        const fetchedData = await fetcher(locale);
        setData(prev => ({...prev, [key]: fetchedData}));
      } catch (error) {
        console.error(`error (${key}):`, error);
      } finally {
        setIsLoading(prev => ({...prev, [key]: false}));
      }
    },
    [data, isLoading, locale]
  );

  const refetchProjects = useCallback(
    () => fetchData("projects", getProjects),
    [fetchData]
  );
  const refetchWorks = useCallback(
    () => fetchData("works", getWorkExperience),
    [fetchData]
  );
  const refetchAboutContact = useCallback(
    () => fetchData("aboutContact", getAboutContact),
    [fetchData]
  );

  useEffect(() => {
    refetchProjects();
    refetchWorks();
    refetchAboutContact();
  }, [locale]);

  const value = useMemo(
    () => ({
      data,
      isLoading,
      refetchProjects,
      refetchWorks,
      refetchAboutContact,
    }),
    [data, isLoading, refetchProjects, refetchWorks, refetchAboutContact]
  );

  return (
    <CMSDataContext.Provider value={value}>{children}</CMSDataContext.Provider>
  );
}
