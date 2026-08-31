import React from 'react';
import { CognitiveProfile } from '../types';

interface RadarChartProps {
  profile: CognitiveProfile;
  size?: number;
}

export const RadarChart: React.FC<RadarChartProps> = ({ profile, size = 320 }) => {
  const center = size / 2;
  const radius = size * 0.38;

  const categories = [
    { key: 'reaksiya', label: 'Reaksiya ⚡', value: profile.reaksiya, color: '#06b6d4' },
    { key: 'xotira', label: 'Xotira 🧠', value: profile.xotira, color: '#8b5cf6' },
    { key: 'diqqat', label: 'Diqqat 🎯', value: profile.diqqat, color: '#ec4899' },
    { key: 'mantiq', label: 'Mantiq 🔢', value: profile.mantiq, color: '#3b82f6' },
    { key: 'vizual', label: 'Vizual 👁️', value: profile.vizual, color: '#10b981' },
    { key: 'muammo', label: 'Strategiya 🧩', value: profile.muammo, color: '#f59e0b' },
  ];

  const count = categories.length;
  const angleStep = (Math.PI * 2) / count;

  // Generate grid levels (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getCoordinates = (angle: number, distance: number) => {
    // Start from top (-PI / 2)
    const currentAngle = angle - Math.PI / 2;
    const x = center + distance * Math.cos(currentAngle);
    const y = center + distance * Math.sin(currentAngle);
    return { x, y };
  };

  // Build points string for the data polygon
  const dataPoints = categories.map((cat, idx) => {
    const angle = idx * angleStep;
    const normalizedValue = Math.max(15, Math.min(100, cat.value)) / 100;
    const { x, y } = getCoordinates(angle, radius * normalizedValue);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative flex flex-col items-center justify-center p-2">
      <svg width={size} height={size} className="overflow-visible select-none drop-shadow-md">
        <defs>
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Circular / Polygonal Grid levels */}
        {gridLevels.map((level, lvlIdx) => {
          const levelRadius = radius * level;
          const polyPoints = Array.from({ length: count }).map((_, i) => {
            const { x, y } = getCoordinates(i * angleStep, levelRadius);
            return `${x},${y}`;
          }).join(' ');

          return (
            <g key={lvlIdx}>
              <polygon
                points={polyPoints}
                fill={lvlIdx === gridLevels.length - 1 ? 'rgba(139, 92, 246, 0.03)' : 'none'}
                stroke="currentColor"
                className="text-purple-500/20 dark:text-purple-400/20"
                strokeWidth="1"
                strokeDasharray={lvlIdx < 4 ? '3 3' : undefined}
              />
              {/* Level indicator (e.g. 50%, 100%) */}
              <text
                x={center + 6}
                y={center - levelRadius + 10}
                className="text-[9px] font-mono fill-slate-400 dark:fill-slate-500 select-none"
              >
                {Math.round(level * 100)}%
              </text>
            </g>
          );
        })}

        {/* Radial Axis Lines */}
        {categories.map((_, idx) => {
          const angle = idx * angleStep;
          const { x, y } = getCoordinates(angle, radius);
          return (
            <line
              key={idx}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="currentColor"
              className="text-purple-500/25 dark:text-purple-400/25"
              strokeWidth="1"
            />
          );
        })}

        {/* Filled Data Polygon */}
        <polygon
          points={dataPoints}
          fill="url(#radarGradient)"
          stroke="#a855f7"
          strokeWidth="2.5"
          filter="url(#glow)"
          className="transition-all duration-700 ease-out"
        />

        {/* Vertices & Category Labels */}
        {categories.map((cat, idx) => {
          const angle = idx * angleStep;
          const normalizedValue = Math.max(15, Math.min(100, cat.value)) / 100;
          const point = getCoordinates(angle, radius * normalizedValue);
          const labelPoint = getCoordinates(angle, radius + 26);

          return (
            <g key={cat.key} className="group cursor-pointer">
              {/* Vertex Dot */}
              <circle
                cx={point.x}
                cy={point.y}
                r="4.5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="2"
                className="transition-all duration-300 group-hover:r-6"
              />

              {/* Label & Value */}
              <text
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[11px] font-medium fill-slate-700 dark:fill-slate-200 group-hover:fill-purple-400 transition-colors"
              >
                {cat.label}
              </text>
              <text
                x={labelPoint.x}
                y={labelPoint.y + 13}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[10px] font-bold font-mono fill-purple-600 dark:fill-purple-300"
              >
                {cat.value}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
