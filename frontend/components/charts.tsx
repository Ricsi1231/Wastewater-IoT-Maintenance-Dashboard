"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { SensorReading } from "@/types";
import { shortTime } from "@/lib/format";

export function SensorLineChart({
  readings,
  dataKey,
  color,
  unit,
}: {
  readings: SensorReading[];
  dataKey: "temperature" | "vibration";
  color: string;
  unit: string;
}) {
  const data = [...readings]
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map((reading) => ({
      time: shortTime(reading.timestamp),
      value: reading[dataKey],
    }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#e7edf5" strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} unit={unit} width={48} />
          <Tooltip formatter={(value) => [`${value} ${unit}`, dataKey]} />
          <Line dataKey="value" dot={false} stroke={color} strokeWidth={2} type="monotone" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
