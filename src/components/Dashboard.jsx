// src/components/Dashboard.jsx
import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from 'recharts';
import { incidents } from '../data/incidents';

const severities = ['total', 'critical', 'major', 'minor'];

export default function Dashboard() {
  const [selectedSeverity, setSelectedSeverity] = useState('total');

  return (
    <div className="dashboard">
      {/* Controls & explanatory text */}
      <section className="controls">
        <h2>Incident Trends Overview</h2>
        <p>
          Analyze monthly incident volumes and understand how they break down
          by severity and attack type.
        </p>

        <label>
          Severity focus:{' '}
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
          >
            {severities.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="charts-grid">
        {/* Line chart */}
        <div className="chart-card">
          <h3>Incidents over Time</h3>
          <p className="chart-description">
            Switch severity to see how critical, major, and minor incidents
            evolve month over month.
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={incidents}
              margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />

              {/* Y axis label */}
              <YAxis
                label={{
                  value: "Number of Incidents",
                  angle: -90,
                  position: "insideLeft",
                }}
              />

              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey={selectedSeverity}
                stroke="#3b82f6"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div className="chart-card">
          <h3>Attack Type Distribution</h3>
          <p className="chart-description">
            Compare phishing, malware, and ransomware incidents to prioritize
            control investments.
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={incidents}
              margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              {/* Y axis with label */}
              <YAxis
                label={{
                  value: "Number of Incidents",
                  angle: -90,
                  position: "insideLeft",
                }}
              />

              <Tooltip />
              <Legend />

              {/* Bars with different colors */}
              <Bar dataKey="phishing" fill="#8884d8" />
              <Bar dataKey="malware" fill="#82ca9d" />
              <Bar dataKey="ransomware" fill="#ff7300" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
