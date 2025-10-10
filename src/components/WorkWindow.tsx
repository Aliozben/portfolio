export function WorkWindow() {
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

      <div className="grid grid-cols-1 gap-4">
        {Object.entries(skills).map(([category, skillList]) => (
          <div
            key={category}
            className="border-2 border-gray-400 p-3"
            style={{borderStyle: "inset"}}
          >
            <div className="mb-2 bg-gray-300 px-2 py-1 border border-gray-400 bg-">
              <div className="flex justify-between items-center">
                <h1 className="font-semibold">{category}</h1>
                <p className="font-light italic text-sm">01-02-2023 / Current</p>
              </div>
              <div className="text-sm font-normal italic border-t-1 mt-1">
                asdasd
              </div>
            </div>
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
    </div>
  );
}
