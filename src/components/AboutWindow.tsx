import React from "react";
import {Code, Coffee, Heart} from "lucide-react";
import {RichText} from "@payloadcms/richtext-lexical/react";
import {useCMSData} from "@/context/CMSDataContext";
import {Loading} from "./Loading";

export function AboutWindow() {
  const {data, isLoading} = useCMSData();
  const aboutMe = data.aboutContact?.aboutMe;

  return (
    <div className="p-4 font-mono">
      <div
        className="border-2 border-gray-400 p-3 mb-4"
        style={{borderStyle: "inset"}}
      >
        <h2 className="text-lg font-bold mb-3 text-gray-800">About Me</h2>
        <div className="flex items-start space-x-4">
          <div className="w-24 h-24 bg-gray-300 border-2 border-gray-400 flex items-center justify-center">
            <Code size={32} className="text-gray-600" />
          </div>
          <div className="flex-1">
            {isLoading.aboutContact || !aboutMe ? (
              <Loading />
            ) : (
              <RichText data={aboutMe} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
