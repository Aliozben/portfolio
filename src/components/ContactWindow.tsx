import React, {useState} from "react";
import {Send, Mail, Phone, MapPin, Linkedin, Github} from "lucide-react";
import {useCMSData} from "@/context/CMSDataContext";
import Link from "next/link";
import {Loading} from "./Loading";
import {useTranslations} from "next-intl";

export function ContactWindow() {
  const {data, isLoading} = useCMSData();
  const t = useTranslations("contact");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Message sent! (This is a demo)");
    setFormData({name: "", email: "", message: ""});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="p-4 font-mono">
      <h2 className="text-lg font-bold mb-4 text-gray-800">{t("title")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading.aboutContact || !data.aboutContact ? (
          <Loading />
        ) : (
          <div
            className="border-2 border-gray-400 p-3"
            style={{borderStyle: "inset"}}
          >
            <h3 className="font-bold mb-3 text-gray-800">{t("contactInfo")}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center text-gray-800">
                <Mail size={16} className="mr-2" />
                <span>{data.aboutContact?.email}</span>
              </div>
              <div className="flex items-center text-gray-800">
                <MapPin size={16} className="mr-2" />
                <span>Remote / Worldwide</span>
              </div>
            </div>

            <h3 className="font-bold mt-4 mb-3 text-gray-800">
              {t("socialLinks")}
            </h3>
            <div className="flex space-x-2">
              <Link
                href={data.aboutContact.linkedin}
                className="px-3 py-2 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                style={{borderStyle: "outset"}}
              >
                <Linkedin size={14} className="mr-1" />
                LinkedIn
              </Link>
              <Link
                href={data.aboutContact.github}
                className="px-3 py-2 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                style={{borderStyle: "outset"}}
              >
                <Github size={14} className="mr-1" />
                GitHub
              </Link>
            </div>
          </div>
        )}
        <div
          className="border-2 border-gray-400 p-3"
          style={{borderStyle: "inset"}}
        >
          <h3 className="font-bold mb-3 text-gray-800">{t("sendMessage")}</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                {t("name")}:
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-1 border-2 border-gray-400 text-xs"
                style={{borderStyle: "inset"}}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Email:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-1 border-2 border-gray-400 text-xs"
                style={{borderStyle: "inset"}}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                {t("message")}:
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full p-1 border-2 border-gray-400 text-xs resize-none"
                style={{borderStyle: "inset"}}
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-gray-200 border border-gray-400 text-xs font-bold flex items-center hover:bg-gray-300"
              style={{borderStyle: "outset"}}
            >
              <Send size={12} className="mr-1" />
              {t("sendMessage")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
