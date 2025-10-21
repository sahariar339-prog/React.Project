import React from 'react'
import { IoSettingsOutline, IoCode } from "react-icons/io5";
import { LuSmartphone } from "react-icons/lu";
import { CiCloud } from "react-icons/ci";
import HeadingSection from "../../components/HeadingSection";

const tools = [
  {
    icon: <IoSettingsOutline />,
    title: "Customizable Settings",
    description: "Easily configure tools to fit your project requirements.",
  },
  {
    icon: <IoCode />,
    title: "Developer-Friendly",
    description: "Optimized for developers with clean and efficient code.",
  },
  {
    icon: <LuSmartphone />,
    title: "Responsive Design",
    description: "Build tools that look great on any device and screen size.",
  },
  {
    icon: <CiCloud />,
    title: "Cloud Integration",
    description: "Seamlessly connect with cloud services for better productivity.",
  },
];

const Tools = () => {
  return (
    <div className='max-w-screen-2xl container mx-auto py-20 px-5'>
      <HeadingSection
        heading="All-in-One Solution for Your Projects"
        subheading="The tools you need"
      />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center'>
        {tools.map((tool, index) => (
          <div key={index} className='p-6 bg-white  border border-slate-200 shadow-blue-400 rounded-lg hover:shadow-2xl transition'>
            <div className='flex justify-center mb-4 text-blue-600 text-5xl'>
              {tool.icon}
            </div>
            <h3 className='text-xl font-semibold mb-2'>{tool.title}</h3>
            <p className='text-gray-600'>{tool.description}</p>
          </div>
        ))}
      </div>

      <div className='text-center mt-10'>
        <button className='bg-blue-600 font-bold text-white px-6 py-3 rounded-md hover:bg-blue-700 transition'>
          Explore More
        </button>
      </div>
    </div>
  );
};

export default Tools;
