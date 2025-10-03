// import { useState, useMemo } from "react";
// import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react";
// import {Tabs,TabsContent,TabsList,TabsTrigger} from "../components/ui/tabs";
// import {Select,SelectContent,SelectGroup,SelectItem,SelectLabel,SelectTrigger,SelectValue} from "../components/ui/select";
// import Sidebar from "../components/layout/Sidebar";

// // Mock data
// const mockCustomers = [
//   {
//     id: 1,
//     name: "Sarah Johnson",
//     email: "sarah.j@example.com",
//     tier: "Diamond",
//     points: 12850,
//     lifetime: 28750,
//     redemptions: 32,
//     lastActivity: "2 hours ago",
//     avatar: "SJ",
//   },
//   {
//     id: 2,
//     name: "Michael Smith",
//     email: "michael.s@example.com",
//     tier: "Platinum",
//     points: 15500,
//     lifetime: 30000,
//     redemptions: 45,
//     lastActivity: "1 hour ago",
//     avatar: "MS",
//   },
//   {
//     id: 3,
//     name: "Emily Davis",
//     email: "emily.d@example.com",
//     tier: "Gold",
//     points: 8900,
//     lifetime: 20500,
//     redemptions: 38,
//     lastActivity: "3 hours ago",
//     avatar: "ED",
//   },
//   {
//     id: 4,
//     name: "David Brown",
//     email: "david.b@example.com",
//     tier: "Silver",
//     points: 7200,
//     lifetime: 15000,
//     redemptions: 24,
//     lastActivity: "4 hours ago",
//     avatar: "DB",
//   },
//   {
//     id: 5,
//     name: "Jessica Wilson",
//     email: "jessica.w@example.com",
//     tier: "Diamond",
//     points: 10300,
//     lifetime: 22000,
//     redemptions: 16,
//     lastActivity: "5 hours ago",
//     avatar: "JW",
//   },
//   {
//     id: 6,
//     name: "Chris Garcia",
//     email: "chris.g@example.com",
//     tier: "Gold",
//     points: 12000,
//     lifetime: 26000,
//     redemptions: 30,
//     lastActivity: "6 hours ago",
//     avatar: "CG",
//   },
//   {
//     id: 7,
//     name: "Anna Martinez",
//     email: "anna.m@example.com",
//     tier: "Platinum",
//     points: 13400,
//     lifetime: 29500,
//     redemptions: 29,
//     lastActivity: "2 days ago",
//     avatar: "AM",
//   },
//   {
//     id: 8,
//     name: "Daniel Rodriguez",
//     email: "daniel.r@example.com",
//     tier: "Diamond",
//     points: 9800,
//     lifetime: 19000,
//     redemptions: 33,
//     lastActivity: "8 hours ago",
//     avatar: "DR",
//   },
// ];

// const tierColors = {
//   Diamond: "bg-purple-500/20 text-purple-300 border-purple-500/30",
//   Platinum: "bg-blue-500/20 text-blue-300 border-blue-500/30",
//   Gold: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
//   Silver: "bg-gray-500/20 text-gray-300 border-gray-500/30",
// };

// const Dashboard = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   return (
//     <div className="flex min-h-screen bg-gray-950">
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
//       <div className={`flex-1 flex flex-col ${isCollapsed ? 'ml-20' : 'ml-64'} transition-all duration-300`}>
//         {/* Header */}
//         <div className="bg-gray-950 border-b border-gray-800 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <button className="text-gray-400 hover:text-white mb-2 flex items-center gap-2">
//                 ← Back
//               </button>
//               <h1 className="text-2xl font-bold text-white">
//                 Customer Management
//               </h1>
//               <p className="text-gray-400 text-sm mt-1">
//                 View and manage loyalty program members
//               </p>
//             </div>
//             <div className="flex items-center gap-3">
//               <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 border border-gray-700">
//                 Configure Customers
//               </button>
//               <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
//                 <Plus size={16} />
//                 Add New Customer
//               </button>
//             </div>
//           </div>

//           {/* Search and Filters */}
//           <div className="flex gap-3 w-[70%]">
//     <div className="flex-1 relative">
//       <Search
//         className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//         size={18}
//       />
//       <input
//         type="text"
//         placeholder="Search customers..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         className="w-full  text-white pl-10 pr-4 py-2 rounded-lg border border-[#393d3e] focus:outline-none focus:border-blue-500"
//       />
//     </div>

//     <Select>
//       <SelectTrigger className="w-[180px] border border-[#393d3e] py-5 ">
//         <SelectValue placeholder="All Tiers" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectGroup>
//           <SelectLabel>Fruits</SelectLabel>
//           <SelectItem value="apple">Apple</SelectItem>
//           <SelectItem value="banana">Banana</SelectItem>
//           <SelectItem value="blueberry">Blueberry</SelectItem>
//           <SelectItem value="grapes">Grapes</SelectItem>
//           <SelectItem value="pineapple">Pineapple</SelectItem>
//         </SelectGroup>
//       </SelectContent>
//     </Select>
//   </div>
//         </div>

//         {/* Table */}
//         <Tabs defaultValue="account" className="w-full p-6">
//   <TabsList className={"bg-[#15161a] border-[#393d3e] border"}>
//     <TabsTrigger
//       className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
//       value="account"
//     >
//       All Customers
//     </TabsTrigger>
//     <TabsTrigger
//       className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
//       value="password"
//     >
//       Point & Cash back Customer
//     </TabsTrigger>
//     <TabsTrigger
//       className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
//       value="password1"
//     >
//       Reward & VOucher Customer Gen{" "}
//     </TabsTrigger>
//   </TabsList>

//           <TabsContent value="account" className="flex-1 overflow-auto">
//             <div className="bg-gray-900 rounded-lg border border-gray-800">
//               <div className="p-4 border-b border-gray-800 flex items-center justify-between">
//                 <div>
//                   <h2 className="text-white font-semibold">Top Customers</h2>
//                   <p className="text-gray-400 text-sm">
//                     Customers with highest point balances
//                   </p>
//                 </div>
//                 <button className="text-blue-400 text-sm hover:text-blue-300">
//                   View All
//                 </button>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="border-b border-gray-800">
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Customer
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Tier
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Points
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Lifetime
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Redemptions
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Last Activity
//                       </th>
//                       <th className="text-left text-gray-400 font-medium text-sm p-4">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {mockCustomers.map((customer) => (
//                       <tr
//                         key={customer.id}
//                         className="border-b border-gray-800 hover:bg-gray-800/50"
//                       >
//                         <td className="p-4">
//                           <div className="flex items-center gap-3">
//                             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
//                               <span className="text-white text-sm font-semibold">
//                                 {customer.avatar}
//                               </span>
//                             </div>
//                             <div>
//                               <p className="text-white font-medium">
//                                 {customer.name}
//                               </p>
//                               <p className="text-gray-400 text-sm">
//                                 {customer.email}
//                               </p>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="p-4">
//                           <span
//                             className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                               tierColors[customer.tier]
//                             }`}
//                           >
//                             {customer.tier}
//                           </span>
//                         </td>
//                         <td className="p-4 text-white font-medium">
//                           {customer.points.toLocaleString()}
//                         </td>
//                         <td className="p-4 text-gray-400">
//                           {customer.lifetime.toLocaleString()}
//                         </td>
//                         <td className="p-4 text-gray-400">
//                           {customer.redemptions}
//                         </td>
//                         <td className="p-4 text-gray-400">
//                           {customer.lastActivity}
//                         </td>
//                         <td className="p-4">
//                           <div className="flex items-center gap-2">
//                             <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
//                               <Eye size={16} />
//                             </button>
//                             <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
//                               <Edit size={16} />
//                             </button>
//                             <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
//                               <Trash2 size={16} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { useState } from "react";
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react";
import {Tabs,TabsContent,TabsList,TabsTrigger} from "../components/ui/tabs";
import Sidebar from "../components/layout/Sidebar";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

// Mock data
const mockCustomers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    tier: "Diamond",
    points: 12850,
    lifetime: 28750,
    redemptions: 32,
    lastActivity: "2 hours ago",
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Michael Smith",
    email: "michael.s@example.com",
    tier: "Platinum",
    points: 15500,
    lifetime: 30000,
    redemptions: 45,
    lastActivity: "1 hour ago",
    avatar: "MS",
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily.d@example.com",
    tier: "Gold",
    points: 8900,
    lifetime: 20500,
    redemptions: 38,
    lastActivity: "3 hours ago",
    avatar: "ED",
  },
  {
    id: 4,
    name: "David Brown",
    email: "david.b@example.com",
    tier: "Silver",
    points: 7200,
    lifetime: 15000,
    redemptions: 24,
    lastActivity: "4 hours ago",
    avatar: "DB",
  },
  {
    id: 5,
    name: "Jessica Wilson",
    email: "jessica.w@example.com",
    tier: "Diamond",
    points: 10300,
    lifetime: 22000,
    redemptions: 16,
    lastActivity: "5 hours ago",
    avatar: "JW",
  },
  {
    id: 6,
    name: "Chris Garcia",
    email: "chris.g@example.com",
    tier: "Gold",
    points: 12000,
    lifetime: 26000,
    redemptions: 30,
    lastActivity: "6 hours ago",
    avatar: "CG",
  },
  {
    id: 7,
    name: "Anna Martinez",
    email: "anna.m@example.com",
    tier: "Platinum",
    points: 13400,
    lifetime: 29500,
    redemptions: 29,
    lastActivity: "2 days ago",
    avatar: "AM",
  },
  {
    id: 8,
    name: "Daniel Rodriguez",
    email: "daniel.r@example.com",
    tier: "Diamond",
    points: 9800,
    lifetime: 19000,
    redemptions: 33,
    lastActivity: "8 hours ago",
    avatar: "DR",
  },
];

const tierColors = {
  Diamond: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Platinum: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Gold: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Silver: "bg-gray-500/20 text-gray-300 border-gray-500/30",
};

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      <div
        className={`flex-1 flex flex-col ${
          isCollapsed ? "ml-20" : "ml-64"
        } transition-all duration-300 overflow-hidden`}
      >
        {/* Header */}
        <div className="bg-gray-950 border-b border-gray-800 p-6 flex-shrink-0">
          <div className="flex items-center justify-between mb-6">
            <div>
              <button className="text-gray-400 hover:text-white mb-2 flex items-center gap-2">
                ← Back
              </button>
              <h1 className="text-2xl font-bold text-white">
                Customer Management
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                View and manage loyalty program members
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 border border-gray-700">
                Configure Customers
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                <Plus size={16} />
                Add New Customer
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-3 w-full lg:w-[70%]">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full  text-white pl-10 pr-4 py-2 rounded-lg border border-[#393d3e] focus:outline-none focus:border-blue-500"
              />
            </div>

            <Select>
              <SelectTrigger className="w-[180px] border border-[#393d3e] py-5 ">
                <SelectValue placeholder="All Tiers" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Fruits</SelectLabel>
                  <SelectItem value="apple">Apple</SelectItem>
                  <SelectItem value="banana">Banana</SelectItem>
                  <SelectItem value="blueberry">Blueberry</SelectItem>
                  <SelectItem value="grapes">Grapes</SelectItem>
                  <SelectItem value="pineapple">Pineapple</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tabs and Table */}
        <Tabs
          defaultValue="account"
          className="flex-1 flex flex-col p-6 overflow-hidden"
        >
          {/* Tabs */}
          <TabsList className={"bg-[#15161a] border-[#393d3e] border"}>
            <TabsTrigger
              className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
              value="account"
            >
              All Customers
            </TabsTrigger>
            <TabsTrigger
              className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
              value="password"
            >
              Point & Cash back Customer
            </TabsTrigger>
            <TabsTrigger
              className="data-[state=active]:bg-[#333738] text-[#393d3e] data-[state=active]:text-white"
              value="password1"
            >
              Reward & Voucher Customer Gen{" "}
            </TabsTrigger>
          </TabsList>

          {/* Table Container */}
          <TabsContent value="account" className="flex-1 bg-gradient-to-br from-gray-900 via-gray-950 to-slate-80 rounded-lg border border-gray-800 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-white font-semibold">Top Customers</h2>
                <p className="text-gray-400 text-sm">
                  Customers with highest point balances
                </p>
              </div>
              <button className="text-white text-sm  border border-[#393d3e] rounded-sm px-4 py-2">
                View All
              </button>
            </div>

            {/* Scrollable Table */}
            <div className="flex-1 overflow-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-gray-900 z-10">
                  <tr className="border-b border-gray-800">
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Customer
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Tier
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Points
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Lifetime
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Redemptions
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Last Activity
                    </th>
                    <th className="text-left text-gray-400 font-medium text-sm p-4">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b border-gray-800 hover:bg-gray-800/50"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-semibold">
                              {customer.avatar}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-white font-medium truncate">
                              {customer.name}
                            </p>
                            <p className="text-gray-400 text-sm truncate">
                              {customer.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${
                            tierColors[customer.tier]
                          }`}
                        >
                          {customer.tier}
                        </span>
                      </td>
                      <td className="p-4 text-white font-medium whitespace-nowrap">
                        {customer.points.toLocaleString()}
                      </td>
                      <td className="p-4 text-gray-400 whitespace-nowrap">
                        {customer.lifetime.toLocaleString()}
                      </td>
                      <td className="p-4 text-gray-400">
                        {customer.redemptions}
                      </td>
                      <td className="p-4 text-gray-400 whitespace-nowrap">
                        {customer.lastActivity}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
                            <Eye size={16} />
                          </button>
                          <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
                            <Edit size={16} />
                          </button>
                          <button className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
