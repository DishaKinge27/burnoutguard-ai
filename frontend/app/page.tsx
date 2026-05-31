"use client";

import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  const [form, setForm] = useState({
    sleep: "",
    work: "",
    stress: "5",
    mood: "5",
    exercise: "",
  });

  const [score, setScore] = useState<number | null>(null);
  const [risk, setRisk] = useState("");
  const [insight, setInsight] = useState(
    "Complete a wellness check-in to receive insights."
  );

  const [history, setHistory] = useState<
    {
      date: string;
      score: number;
      risk: string;
    }[]
  >([]);
useEffect(() => {
  const saved = localStorage.getItem(
    "burnout-history"
  );

  if (saved) {
    setHistory(JSON.parse(saved));
  }
}, []);

useEffect(() => {
  localStorage.setItem(
    "burnout-history",
    JSON.stringify(history)
  );
}, [history]);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const sleep = Number(form.sleep);
    const work = Number(form.work);
    const stress = Number(form.stress);
    const mood = Number(form.mood);
    const exercise = Number(form.exercise);

    const burnoutScore =
      work * 3 +
      stress * 7 -
      sleep * 2 -
      mood * 2 -
      exercise * 0.1;

    const finalScore = Math.max(
      0,
      Math.round(burnoutScore)
    );

    setScore(finalScore);

    let riskLevel = "";

    if (finalScore < 30) {
      riskLevel = "Low";
    } else if (finalScore < 60) {
      riskLevel = "Moderate";
    } else {
      riskLevel = "High";
    }

    setRisk(riskLevel);

    setHistory((prev) => [
      ...prev,
      {
        date: new Date().toLocaleDateString(),
        score: finalScore,
        risk: riskLevel,
      },
    ]);

    let recommendation =
      "Your wellness habits appear balanced.";

    if (sleep < 7) {
      recommendation =
        "Increase sleep duration for better recovery.";
    }

    if (stress > 7) {
      recommendation =
        "High stress detected. Consider mindfulness breaks.";
    }

    if (exercise < 30) {
      recommendation +=
        " Try adding more daily physical activity.";
    }

    setInsight(recommendation);
  };

  const chartData = history.map(
    (entry, index) => ({
      day: `Entry ${index + 1}`,
      score: entry.score,
    })
  );

  return (
    <main
      className={
        darkMode
          ? "min-h-screen bg-slate-900 text-white p-8"
          : "min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-8"
      }
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-bold">
            BurnoutGuard AI
          </h1>

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="px-4 py-2 rounded-lg bg-black text-white"
          >
            {darkMode
              ? "Light Mode"
              : "Dark Mode"}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white text-black p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg mb-4">
              Wellness Score
            </h2>

            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full border-8 border-blue-500 flex items-center justify-center">
                <span className="text-3xl font-bold">
                  {score ?? "--"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white text-black p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg">
              Burnout Risk
            </h2>

            <p
  className={`text-3xl font-bold mt-4 ${
    risk === "Low"
      ? "text-green-600"
      : risk === "Moderate"
      ? "text-yellow-600"
      : risk === "High"
      ? "text-red-600"
      : ""
  }`}
>
  {risk || "--"}
</p>
          </div>

          <div className="bg-white text-black p-6 rounded-2xl shadow">
            <h2 className="font-semibold text-lg">
              AI Insight
            </h2>

            <p className="mt-4">
              {insight}
            </p>
          </div>
        </div>

        <div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
          <h2 className="text-2xl font-bold mb-6">
            Daily Wellness Check-In
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="number"
              name="sleep"
              placeholder="Sleep Hours"
              value={form.sleep}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="number"
              name="work"
              placeholder="Work Hours"
              value={form.work}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <div>
  <label className="font-medium">
    Stress Level: {form.stress}/10
  </label>

  <input
    type="range"
    min="1"
    max="10"
    name="stress"
    value={form.stress}
    onChange={handleChange}
    className="w-full"
  />

  <div className="flex justify-between text-xs text-gray-500">
    <span>😌 Calm</span>
    <span>😫 Overwhelmed</span>
  </div>
</div>
            <div>
  <label className="font-medium">
    Mood Level: {form.mood}/10
  </label>

  <input
    type="range"
    min="1"
    max="10"
    name="mood"
    value={form.mood}
    onChange={handleChange}
    className="w-full"
  />

  <div className="flex justify-between text-xs text-gray-500">
    <span>😞 Low</span>
    <span>😊 Excellent</span>
  </div>
</div>

            <input
              type="number"
              name="exercise"
              placeholder="Exercise Minutes"
              value={form.exercise}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Analyze Wellness
            </button>
          </form>
        </div>

        <div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Burnout Trend
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={chartData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
<div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
  <h2 className="text-2xl font-bold mb-4">
    Wellness Summary
  </h2>

  <div className="grid md:grid-cols-3 gap-4">
    <div>
      <p className="text-gray-500">
        Total Check-ins
      </p>
      <p className="text-3xl font-bold">
        {history.length}
      </p>
    </div>

    <div>
      <p className="text-gray-500">
        Average Score
      </p>
      <p className="text-3xl font-bold">
        {history.length
          ? Math.round(
              history.reduce(
                (sum, item) => sum + item.score,
                0
              ) / history.length
            )
          : "--"}
      </p>
    </div>

    <div>
      <p className="text-gray-500">
        Latest Risk
      </p>
      <p className="text-3xl font-bold">
        {risk || "--"}
      </p>
    </div>
  </div>
</div>
        <div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Wellness History
          </h2>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left">
                  Date
                </th>
                <th className="text-left">
                  Score
                </th>
                <th className="text-left">
                  Risk
                </th>
              </tr>
            </thead>

            <tbody>
              {history.map(
                (entry, index) => (
                  <tr
                    key={index}
                    className="border-b"
                  >
                    <td>{entry.date}</td>
                    <td>{entry.score}</td>
                    <td>{entry.risk}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
   <button
  onClick={() => {
    setHistory([]);
    localStorage.removeItem(
      "burnout-history"
    );
  }}
  className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
>
  Clear History
</button>
        <div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
          <h2 className="text-2xl font-bold mb-4">
            SDG 3 Impact
          </h2>

          <p>
            BurnoutGuard AI promotes mental
            health awareness by helping users
            monitor stress, sleep, mood,
            workload, and physical activity.
            Early identification of burnout
            risk supports preventive wellness
            practices and aligns with SDG 3:
            Good Health and Well-being.
          </p>
        </div>
<div className="bg-white text-black p-6 rounded-2xl shadow mt-8">
  <h2 className="text-2xl font-bold mb-4">
    Wellness Tips
  </h2>

  <ul className="list-disc ml-6 space-y-2">
    <li>Maintain 7–9 hours of sleep.</li>
    <li>Exercise at least 30 minutes daily.</li>
    <li>Take regular breaks during work.</li>
    <li>Practice mindfulness and stress management.</li>
    <li>Stay socially connected.</li>
  </ul>
</div>
        <div className="bg-yellow-50 text-black p-6 rounded-2xl shadow mt-8">
          <h2 className="font-bold mb-2">
            Educational Disclaimer
          </h2>
        

          <p>
            BurnoutGuard AI provides
            educational wellness insights
            based on self-reported
            information. It is not intended
            to diagnose medical or
            psychological conditions.
          </p>
        </div>

        <footer className="text-center mt-12 mb-6 text-sm">
          Built for SDG 3: Good Health and
          Well-being • BurnoutGuard AI
        </footer>
      </div>
    </main>
  );
}