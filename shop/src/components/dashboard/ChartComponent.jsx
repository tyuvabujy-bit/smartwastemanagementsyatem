import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartComponent = ({ type = 'line', data, options = {} }) => {
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  const chartProps = {
    data,
    options: { ...defaultOptions, ...options },
  };

  if (type === 'bar') return <Bar {...chartProps} />;
  if (type === 'doughnut') return <Doughnut {...chartProps} />;
  return <Line {...chartProps} />;
};

export default ChartComponent;
