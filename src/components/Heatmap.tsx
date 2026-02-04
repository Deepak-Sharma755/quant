"use client";
import React from 'react';

type HeatmapProps = {
    activity: { [date: string]: number };
};

export default function Heatmap({ activity }: HeatmapProps) {
    // Generate dates for the last 365 days
    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 364);

    const weeks = [];
    let currentWeek = [];
    let currentDate = new Date(startDate);

    // Adjust start to Sunday
    while (currentDate.getDay() !== 0) {
        currentWeek.push(null);
        currentDate.setDate(currentDate.getDate() - 1);
    }
    currentWeek = []; // Reset, we just wanted to find the alignment but for simple grid let's just do weeks

    // Re-setup
    currentDate = new Date(startDate);
    // Go until we hit a sunday to start the first week?
    // Actually simpler: 52 columns, 7 rows.

    // Let's build a simpler logic: array of 53 weeks x 7 days

    const data = [];
    let iterDate = new Date(startDate);

    while (iterDate <= today) {
        const dateStr = iterDate.toISOString().split('T')[0];
        const count = activity[dateStr] || 0;
        data.push({ date: dateStr, count });
        iterDate.setDate(iterDate.getDate() + 1);
    }

    // Now organize into columns (weeks)
    // We need to pad the beginning to align with Day of Week
    const dayOfWeek = startDate.getDay(); // 0 = Sunday
    const paddedData = Array(dayOfWeek).fill(null).concat(data);

    return (
        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', padding: '1rem', border: '1px solid #E2E8F0', background: 'white' }}>
            {Array.from({ length: Math.ceil(paddedData.length / 7) }).map((_, weekIndex) => (
                <div key={weekIndex} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {Array.from({ length: 7 }).map((_, dayIndex) => {
                        const dayData = paddedData[weekIndex * 7 + dayIndex];
                        if (!dayData) return <div key={dayIndex} style={{ width: '10px', height: '10px' }}></div>;

                        let color = '#ebedf0';
                        if (dayData.count > 0) color = '#c6e48b';
                        if (dayData.count > 2) color = '#7bc96f';
                        if (dayData.count > 4) color = '#239a3b';
                        if (dayData.count > 8) color = '#196127';

                        return (
                            <div
                                key={dayIndex}
                                title={`${dayData.date}: ${dayData.count} contributions`}
                                style={{
                                    width: '10px',
                                    height: '10px',
                                    background: color,
                                    borderRadius: '2px'
                                }}
                            ></div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
