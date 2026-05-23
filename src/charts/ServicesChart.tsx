import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { PolarArea } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend
);

type Props = {
  data: {
    name: string;
    total: number;
  }[];
};

export default function ServicesChart({ data }: Props) {
  const chartData = {
    labels: data.map((x) => x.name),
    datasets: [
      {
        label: "Servicios",
        data: data.map((x) => x.total),
        backgroundColor: [
          "rgba(59,130,246,0.7)",
          "rgba(16,185,129,0.7)",
          "rgba(245,158,11,0.7)",
          "rgba(239,68,68,0.7)",
        ],
      },
    ],
  };

  return <PolarArea data={chartData} />;
}