import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const AttendanceChart = ({ percentage }) => {
    const data = [
        { name: 'Present', value: percentage },
        { name: 'Absent', value: 100 - percentage },
    ];
    const COLORS = ['#0088FE', '#FF8042'];

    return (
        <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
            <h5 className="text-center mt-2">{percentage}% Attendance</h5>
        </div>
    );
};

export default AttendanceChart;