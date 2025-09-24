export function SkillsWindow() {
  const skills = {
    Frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"],
    Backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Express"],
    Tools: ["Git", "Docker", "Figma", "VS Code", "Linux"],
    "Soft Skills": [
      "Problem Solving",
      "Communication",
      "Team Work",
      "Creativity",
    ],
  };

  return (
    <div className="p-4 font-mono">
      <h2 className="text-lg font-bold mb-4 text-gray-800">Technical Skills</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(skills).map(([category, skillList]) => (
          <div
            key={category}
            className="border-2 border-gray-400 p-3"
            style={{borderStyle: "inset"}}
          >
            <h3 className="font-bold mb-2 text-gray-800 bg-gray-300 px-2 py-1 border border-gray-400">
              {category}
            </h3>
            <div className="space-y-1">
              {skillList.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center text-sm text-gray-800"
                >
                  <div className="w-2 h-2 bg-blue-600 mr-2 border border-gray-400"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-4 border-2 border-gray-400 p-3"
        style={{borderStyle: "inset"}}
      >
        <h3 className="font-bold mb-2 text-gray-800">Experience Level</h3>
        <div className="space-y-2">
          {[
            "JavaScript/TypeScript",
            "React/Vue",
            "Backend Development",
            "Database Design",
          ].map((tech, index) => (
            <div key={index} className="flex items-center text-sm">
              <span className="w-32 text-gray-800">{tech}</span>
              <div className="flex-1 bg-gray-300 border border-gray-400 h-4 mx-2">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-700"
                  style={{width: `${85 + index * 3}%`}}
                ></div>
              </div>
              <span className="text-gray-800">Expert</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
