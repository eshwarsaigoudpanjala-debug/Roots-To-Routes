'use client';

import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
  CategoryScale,
  LinearScale,
  BarElement
);

interface NutritionChartProps {
  nutrition: {
    carbohydrates: number;
    protein: number;
    fat: number;
    fiber: number;
    calories: number;
  };
  name: string;
}

export const NutritionChart: React.FC<NutritionChartProps> = ({ nutrition, name }) => {
  const doughnutData = {
    labels: ['Carbs (g)', 'Protein (g)', 'Fat (g)', 'Fiber (g)'],
    datasets: [
      {
        label: 'Grams per 100g',
        data: [
          nutrition.carbohydrates,
          nutrition.protein,
          nutrition.fat,
          nutrition.fiber
        ],
        backgroundColor: [
          'rgba(245, 158, 11, 0.75)', // amber-500
          'rgba(16, 185, 129, 0.75)', // emerald-500
          'rgba(239, 68, 68, 0.75)',  // rose-500
          'rgba(59, 130, 246, 0.75)',  // blue-500
        ],
        borderColor: [
          '#f59e0b',
          '#10b981',
          '#ef4444',
          '#3b82f6',
        ],
        borderWidth: 1.5,
      },
    ],
  };

  const barData = {
    labels: ['Carbs', 'Protein', 'Fat', 'Fiber'],
    datasets: [
      {
        label: 'Nutrient Content (g/100g)',
        data: [
          nutrition.carbohydrates,
          nutrition.protein,
          nutrition.fat,
          nutrition.fiber
        ],
        backgroundColor: 'rgba(16, 185, 129, 0.6)',
        borderColor: '#10b981',
        borderWidth: 1.5,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'rgba(120, 120, 120, 0.9)',
          font: {
            size: 11,
            family: 'Outfit'
          }
        }
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return ` ${context.label}: ${context.raw}g`;
          }
        }
      }
    },
    cutout: '65%'
  };

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-around gap-6 py-4">
      {/* Doughnut Chart */}
      <div className="relative h-56 w-56">
        <Doughnut data={doughnutData} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xs font-semibold text-slate-500 uppercase tracking-widest">Calories</span>
          <span className="text-2xl font-black text-emerald-800 dark:text-emerald-300">{nutrition.calories}</span>
          <span className="text-2xs text-slate-400 font-medium">kcal/100g</span>
        </div>
      </div>

      {/* Bar Chart Representation */}
      <div className="h-44 flex-grow max-w-sm w-full">
        <Bar 
          data={barData} 
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: 'rgba(128,128,128,0.1)' }
              },
              x: {
                grid: { display: false }
              }
            }
          }} 
        />
      </div>
    </div>
  );
};
export default NutritionChart;
