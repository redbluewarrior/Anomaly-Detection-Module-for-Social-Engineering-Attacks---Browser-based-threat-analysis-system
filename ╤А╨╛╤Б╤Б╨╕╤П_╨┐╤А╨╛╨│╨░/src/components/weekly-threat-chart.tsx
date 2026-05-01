import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

// Sample data for the chart
const data = [
  { day: "Пн", threats: 4 },
  { day: "Вт", threats: 7 },
  { day: "Ср", threats: 5 },
  { day: "Чт", threats: 12 },
  { day: "Пт", threats: 8 },
  { day: "Сб", threats: 3 },
  { day: "Вс", threats: 2 }
];

export const WeeklyThreatChart: React.FC = () => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3694FF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3694FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="day" 
            tick={{ fill: '#a1a1aa' }} 
            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} 
          />
          <YAxis 
            tick={{ fill: '#a1a1aa' }} 
            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '6px',
              color: '#f0f0f0'
            }} 
          />
          <Area 
            type="monotone" 
            dataKey="threats" 
            stroke="#3694FF" 
            fillOpacity={1} 
            fill="url(#colorThreats)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};