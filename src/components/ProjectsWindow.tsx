import {ExternalLink, Github} from "lucide-react";
import {getPayload} from "payload";
import config from "@payload-config";
import Link from "next/link";
import {getProjects} from "@/app/actions/getProjects";
import {useEffect, useState} from "react";
import {Project} from "@/payload-types";
import Image from "next/image";

export function ProjectsWindow() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    async function fetchProjects() {
      const data = await getProjects(); // calls server function
      setProjects(data);
    }
    fetchProjects();
  }, []);

  return (
    <div className="p-4 font-mono">
      <h2 className="text-lg font-bold mb-4 text-gray-800">
        Featured Projects
      </h2>

      <div className="grid grid-cols-1  gap-4 max-h-96 overflow-y-auto">
        {projects.map(project => (
          <div
            key={project.id}
            className="border-2 border-gray-400 p-3 bg-white"
            style={{borderStyle: "inset"}}
          >
            <div className="flex items-start space-x-3">
              <Image
                src={
                  typeof project.icon !== "number" && project.icon
                    ? project.icon.url || "/default-project-icon.png"
                    : "/default-project-icon.png"
                }
                alt={project.title}
                width={32}
                height={32}
              />
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-700 mb-2">
                  {project.briefDescription}
                </p>

                <div className="flex flex-wrap gap-1 mb-2">
                  {project.techStack?.map(tech => (
                    <span
                      key={tech.id}
                      className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs"
                      style={{borderStyle: "outset"}}
                    >
                      {tech.tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-2">
                  {project.sourceCodeURL && (
                    <Link
                      className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                      style={{borderStyle: "outset"}}
                      href={project.sourceCodeURL}
                    >
                      <Github size={12} className="mr-1" />
                      Code
                    </Link>
                  )}
                  {project.websiteURL && (
                    <Link
                      className="px-2 py-1 bg-gray-200 border border-gray-400 text-xs flex items-center hover:bg-gray-300"
                      style={{borderStyle: "outset"}}
                      href={project.websiteURL}
                    >
                      <ExternalLink size={12} className="mr-1" />
                      Live
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
