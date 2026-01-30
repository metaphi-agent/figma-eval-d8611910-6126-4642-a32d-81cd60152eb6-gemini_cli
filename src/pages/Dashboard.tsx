import React from 'react';
import StatCard from '../components/widgets/StatCard';
import { BarChart2, DollarSign, FileText, Activity, Calendar } from 'lucide-react';
import Card from '../components/ui/Card';

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-5">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
            title="Earnings" 
            value="$350.4" 
            icon={BarChart2} 
            iconBg="bg-[#F4F7FE]"
            iconColor="text-[#4318FF]"
        />
        <StatCard 
            title="Spend this month" 
            value="$642.39" 
            icon={DollarSign} 
            iconBg="bg-[#F4F7FE]"
            iconColor="text-[#4318FF]"
        />
        <StatCard 
            title="Sales" 
            value="$574.34" 
            subtitle="since last month"
            subValue="+23%"
            icon={FileText} 
            iconBg="bg-[#F4F7FE]"
            iconColor="text-[#4318FF]"
        />
        <StatCard 
            title="Your Balance" 
            value="$1,000" 
            icon={Activity} 
            iconBg="bg-[#F4F7FE]" // The original had a gradient/image, simplifying for now
            iconColor="text-[#4318FF]"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="min-h-[345px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-[#2B3674]">Total Spent</h3>
                <button className="p-2 bg-[#F4F7FE] rounded-lg text-[#4318FF]">
                    <Calendar size={18} />
                </button>
            </div>
            <div className="h-[250px] flex items-end justify-between gap-2 px-2">
                {/* Mock Chart */}
                {[50, 70, 40, 90, 60, 80, 50].map((h, i) => (
                    <div key={i} className="w-full bg-[#4318FF] rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}></div>
                ))}
            </div>
        </Card>

        <Card className="min-h-[345px]">
            <h3 className="text-lg font-bold text-[#2B3674] mb-6">Weekly Revenue</h3>
             <div className="h-[250px] flex items-end justify-between gap-2 px-2 relative">
                 {/* Mock Line Chart (CSS approximate) */}
                 <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                     [Line Chart Visualization]
                 </div>
            </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="min-h-[345px]">
              <h3 className="text-lg font-bold text-[#2B3674] mb-4">Check Table</h3>
              <div className="overflow-x-auto">
                  <table className="w-full text-left">
                      <thead>
                          <tr className="text-[#A3AED0] text-sm font-medium border-b border-gray-100">
                              <th className="pb-3">NAME</th>
                              <th className="pb-3">PROGRESS</th>
                              <th className="pb-3">QUANTITY</th>
                              <th className="pb-3">DATE</th>
                          </tr>
                      </thead>
                      <tbody className="text-sm font-bold text-[#2B3674]">
                          {[1, 2, 3, 4].map(i => (
                              <tr key={i} className="border-b border-gray-50 last:border-none">
                                  <td className="py-4">Horizon UI PRO</td>
                                  <td className="py-4">17.5%</td>
                                  <td className="py-4">2.458</td>
                                  <td className="py-4">24 Jan 2021</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
               <Card className="min-h-[345px]">
                    <h3 className="text-lg font-bold text-[#2B3674]">Daily Traffic</h3>
                    <div className="mt-4">
                        <div className="text-3xl font-bold text-[#2B3674]">2.579</div>
                        <div className="text-sm text-[#A3AED0]">Visitors</div>
                    </div>
               </Card>
               <Card className="min-h-[345px]">
                    <h3 className="text-lg font-bold text-[#2B3674]">Your Pie Chart</h3>
                     <div className="flex items-center justify-center h-full pb-8">
                        <div className="w-32 h-32 rounded-full border-8 border-[#4318FF] border-r-[#6AD2FF] border-b-[#EFF4FB]"></div>
                     </div>
               </Card>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
