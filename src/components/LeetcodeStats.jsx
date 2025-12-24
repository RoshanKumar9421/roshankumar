

import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const LeetcodeStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`https://leetcode-api-faisalshohag.vercel.app/Roshankumar9421`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched LeetCode Data:", data);
        setStats(data);
      })
      .catch((err) => console.error("Fetch Error:", err));
  }, []);

  if (!stats) {
    return <p className="text-center text-white">Loading LeetCode Stats...</p>;
  }

  const easy = stats.easySolved;
  const medium = stats.mediumSolved;
  const hard = stats.hardSolved;
  const totalSolved = stats.totalSolved;
  const rank = stats.ranking?.toLocaleString() || "N/A";

  return (
    <>
      <p className="text-2xl py-2 text-gray-400">Leetcode statistics</p>

      <section className="p-3">
        <div className="grid md:grid-cols-2 gap-8">

          {/* Problems Solved */}
          <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#020617] text-white shadow-2xl border border-white/10">
            <h3 className="text-2xl font-bold mb-4">Problems Solved</h3>

            <div className="flex items-center gap-8">
              <div className="w-24 h-24">
                <CircularProgressbar
                  value={totalSolved}
                  maxValue={3000}
                  text={`${totalSolved}`}
                  styles={buildStyles({
                    textColor: "#fff",
                    pathColor: "#06b6d4",
                    trailColor: "rgba(255, 255, 255, 0.1)",
                  })}
                />
              </div>

              <div className="space-y-1 text-lg font-medium">
                <p>Easy: <span className="text-green-400">{easy}</span></p>
                <p>Medium: <span className="text-yellow-200">{medium}</span></p>
                <p>Hard: <span className="text-red-300">{hard}</span></p>
              </div>
            </div>
          </div>

          {/* Rank Card */}
          <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#020617] text-white shadow-2xl border border-white/10">
            <h3 className="text-2xl font-bold mb-4">Global Ranking</h3>
            <p className="text-4xl font-bold animate-pulse">#{rank}</p>
          </div>

        </div>
      </section>
    </>
  );
};

export default LeetcodeStats;
