import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useSelector } from 'react-redux';

const StatsChart = () => {
  const { members } = useSelector(state => state.members);

  const data = [
    { name: 'Working', value: members.filter(m => m.status === 'Working').length, color: '#10b981' }, // Emerald
    { name: 'Meeting', value: members.filter(m => m.status === 'Meeting').length, color: '#3b82f6' }, // Blue
    { name: 'Break', value: members.filter(m => m.status === 'Break').length, color: '#f59e0b' },   // Amber
    { name: 'Offline', value: members.filter(m => m.status === 'Offline').length, color: '#64748b' }, // Slate
  ].filter(item => item.value > 0);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-80 flex flex-col">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Team Distribution</h3>
      <div className="flex-1 w-full h-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsChart;