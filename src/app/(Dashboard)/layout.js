// import React from 'react';
// import DashboardSidebar from '../components/DashboardSidebar';

// const DashBoardLayout = ({children}) => {
//     return (
//         <div>
//             <div>
//                 <DashboardSidebar></DashboardSidebar>
//             </div>
//             <div>{children}</div>
//         </div>
//     );
// };

// export default DashBoardLayout;

import React from "react";
import DashboardSidebar from "../components/DashboardSidebar";

const DashBoardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-pink-50/30">
      {/* Left Sidebar: 20% width on desktop */}
      <aside className="w-full lg:w-[20%] lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-pink-100 flex-shrink-0">
        <div className="lg:sticky lg:top-0 lg:h-screen overflow-y-auto">
          <DashboardSidebar />
        </div>
      </aside>

      {/* Main Content: 80% width on desktop */}
      <main className="w-full lg:w-[80%] min-h-screen p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default DashBoardLayout;


