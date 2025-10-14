import {getWorkExperience} from "@/actions/getWorkEx";
import {useCMSData} from "@/context/CMSDataContext";
import {Work} from "@/payload-types";
import {useLocale} from "next-intl";
import {useEffect, useState} from "react";

export function WorkWindow() {
  // const locale = useLocale();
  // const [works, setWorks] = useState<Work[]>([]);
  const {data} = useCMSData();
  console.log(data);
  // useEffect(() => {
  //   const fetchWork = async () => {
  //     const data = await getWorkExperience(locale);
  //     setWorks(data);
  //   };
  //   fetchWork();
  // }, []);
  return (
    <div className="p-4 font-mono">
      <div className="grid grid-cols-1 gap-4">
        {data.works &&
          data.works.map(work => (
            <div
              key={work.id}
              className="border-2 border-gray-400 p-3"
              style={{borderStyle: "inset"}}
            >
              <div className="mb-2 bg-gray-300 px-2 py-1 border border-gray-400 bg-">
                <div className="flex justify-between items-center">
                  <h1 className="font-semibold">{work.Title}</h1>
                  <p className="font-light italic text-xs">{work.Date}</p>
                </div>
                <div className="text-sm font-normal italic border-t-1 mt-1">
                  {work.Company}
                </div>
              </div>
              <div className="space-y-1">
                {work.Points?.map(point => (
                  <div
                    key={point.id}
                    className="flex gap-2 text-xs text-gray-800"
                  >
                    <div className="w-1  bg-blue-600 mx-1 border border-gray-400" />
                    <span>{point.point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
