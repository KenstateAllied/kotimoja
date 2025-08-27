import React from 'react';
import SolutionContact from './SolutionContact';
import activity1 from '../assets/gov.jpg';
import activity2 from '../assets/gov2.jpg';
import activity3 from '../assets/gov3.jpg';
import activity4 from '../assets/gov4.jpg';

const TodayActivity = () => {
  return (
    <>
<div className="max-w-[900px]  mx-auto mb-20 text-center">
  {/* Sub Title with lines */}
  <div className="relative inline-block uppercase text-[coral] mt-8">
    {/* Left Line */}
    <span className="absolute top-1/2 right-full transform -translate-y-1/2 mr-4 w-[100px] border-t border-[coral]"></span>
    
    {/* Text */}
    <h4 className="inline-block px-4 font-semibold text-lg">Today Activity</h4>
    
    {/* Right Line */}
    <span className="absolute top-1/2 left-full transform -translate-y-1/2 ml-4 w-[50px] border-t border-[coral]"></span>
  </div>

  
  </div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-8 ">
  {/* Box 1 */}
  <div className="rounded shadow-md flex flex-col h-full bg-white animate-fadeInUp hover:bg-teal-800 transition-opacity " style={{ animationDelay: '0.3s', animationName: 'fadeInUp', visibility: 'visible' }}>
    <div className="rounded-t overflow-hidden h-[250px]">
      <img src={activity1} alt="Image" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-b bg-white p-2 flex flex-col">
      <div className="overflow-y-scroll px-1 h-[250px]">
        <p className="mb-1 text-sm text-gray-600">Jul 1 2025 11:18PM</p>
        <p className="mb-2 font-bold text-justify text-base">
          Inspecting guard of honor
        </p>
        <p className="mb-2 text-justify text-sm text-gray-800">
          Uasin Gishu county Headquaters
        </p>
      </div>
    </div>
  </div>

  {/* Box 2 */}
  <div className="rounded shadow-md flex flex-col h-full bg-white animate-fadeInUp hover:bg-teal-800 transition-opacity" style={{ animationDelay: '0.3s', animationName: 'fadeInUp', visibility: 'visible' }}>
    <div className="rounded-t overflow-hidden h-[250px]">
      <img src={activity2} alt="Image" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-b bg-white p-2 flex flex-col">
      <div className="overflow-y-scroll px-1 h-[250px]">
        <p className="mb-1 text-sm text-gray-600">Jul 2 2025 10:00AM</p>
        <p className="mb-2 font-bold text-justify text-base">
          Gov Speech
        </p>
        <p className="mb-2 text-justify text-sm text-gray-800">
          County Chambers
        </p>
      </div>
    </div>
  </div>

  {/* Box 3 */}
  <div className="rounded shadow-md flex flex-col h-full bg-white animate-fadeInUp hover:bg-teal-800 transition-opacity" style={{ animationDelay: '0.3s', animationName: 'fadeInUp', visibility: 'visible' }}>
    <div className="rounded-t overflow-hidden h-[250px]">
      <img src={activity3} alt="Image" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-b bg-white p-2 flex flex-col">
      <div className="overflow-y-scroll px-1 h-[250px]">
        <p className="mb-1 text-sm text-gray-600">Jul 3 2025 05:30PM</p>
        <p className="mb-2 font-bold text-justify text-base">
          County Roads Inspection
        </p>
        <p className="mb-2 text-justify text-sm text-gray-800">
          Huruma
        
        </p>
      </div>
    </div>
  </div>

  {/* Box 4 */}
  <div className="rounded shadow-md flex flex-col h-full bg-white animate-fadeInUp hover:bg-teal-800 transition-opacity" style={{ animationDelay: '0.3s', animationName: 'fadeInUp', visibility: 'visible' }}>
    <div className="rounded-t overflow-hidden h-[250px]">
      <img src={activity4} alt="Image" className="w-full h-full object-cover" />
    </div>
    <div className="rounded-b bg-gray-100 p-2 flex flex-col">
      <div className="overflow-y-scroll px-1 h-[250px]">
        <p className="mb-1 text-sm text-gray-600">Jul 4 2025 09:45AM</p>
        <p className="mb-2 font-bold text-justify text-base">
          Deputy Speaker Swearing In
        </p>
        <p className="mb-2 text-justify text-sm text-gray-800">
          County Chambers
        </p>
      </div>
      
    </div>
     
  </div>

</div>
<div className="pt-6 flex justify-center mb-12">
  <a
    href="#"
    className="bg-[#fd7e14] hover:bg-blue-700 text-white py-3 px-5 rounded-full transition duration-300"
  >
    View Activity
  </a>
</div>

<SolutionContact/>
    </>
  )
}

export default TodayActivity;
