import React from 'react';
import Card from '../ui/Card';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  subValue?: string;
  subtitle?: string; // e.g. "since last month"
  iconBg?: string;
  iconColor?: string;
}

const StatCard = ({ icon: Icon, title, value, subValue, subtitle, iconBg = 'bg-[#F4F7FE]', iconColor = 'text-[#4318FF]' }: StatCardProps) => {
  return (
    <Card className="flex items-center gap-4 py-4 px-4 h-full">
      <div className={`flex items-center justify-center w-14 h-14 rounded-full ${iconBg} ${iconColor}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-[#A3AED0]">{title}</p>
        <h4 className="text-2xl font-bold text-[#2B3674] mt-1">{value}</h4>
        {(subValue || subtitle) && (
            <p className="text-xs mt-1">
                {subValue && <span className="text-green-500 font-bold mr-1">{subValue}</span>}
                {subtitle && <span className="text-[#A3AED0]">{subtitle}</span>}
            </p>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
