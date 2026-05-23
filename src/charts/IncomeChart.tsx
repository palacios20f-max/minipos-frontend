import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

type Props = {
  data: {
    week: string;
    total: number;
  }[];
};

export default function IncomeChart({ data }: Props) {
  const chartData = {
    labels: data.map((x) => x.week),
    datasets: [
      {
        label: "Ingresos",
        data: data.map((x) => x.total),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.4)",
        tension: 0.4,
      },
    ],
  };

  return <Line data={chartData} />;
}