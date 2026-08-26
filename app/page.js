"use client";

import { useState } from "react";

const colleges = [
  {
    id: 1,
    name: "Northstar Institute of Technology",
    course: "B.Tech",
    state: "Karnataka",
    closingRank: 12000,
    annualFee: 180000,
  },
  {
    id: 2,
    name: "Western School of Engineering",
    course: "B.Tech",
    state: "Maharashtra",
    closingRank: 25000,
    annualFee: 145000,
  },
  {
    id: 3,
    name: "Capital Tech University",
    course: "B.Tech",
    state: "Delhi NCR",
    closingRank: 8500,
    annualFee: 220000,
  },
  {
    id: 4,
    name: "Deccan College of Engineering",
    course: "B.Tech",
    state: "Telangana",
    closingRank: 40000,
    annualFee: 110000,
  },
  {
    id: 5,
    name: "Summit School of Management",
    course: "MBA",
    state: "Maharashtra",
    closingRank: 18000,
    annualFee: 240000,
  },
  {
    id: 6,
    name: "Lakeside Business School",
    course: "MBA",
    state: "Karnataka",
    closingRank: 32000,
    annualFee: 175000,
  },
  {
    id: 7,
    name: "Capital Institute of Management",
    course: "MBA",
    state: "Delhi NCR",
    closingRank: 12000,
    annualFee: 210000,
  },
  {
    id: 8,
    name: "Eastern Business Academy",
    course: "MBA",
    state: "West Bengal",
    closingRank: 45000,
    annualFee: 130000,
  },
];

const Home = () => {
  const [formData, setFormData] = useState({
    course: "B.Tech",
    rank: "10000",
    state: "Any",
    maxFee: "200000",
  });

  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const states = ["Any", ...new Set(colleges.map((c) => c.state))];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "rank" || name === "maxFee") {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSearched(true);

    const rank = Number(formData.rank);
    const maxFee = Number(formData.maxFee);

    if (!formData.rank || Number.isNaN(rank) || rank <= 0) {
      setError("rank");
      setResult([]);
      return;
    }

    if (!formData.maxFee || Number.isNaN(maxFee) || maxFee <= 0) {
      setError("maxFee");
      setResult([]);
      return;
    }

const filtered = colleges.filter(college => college.course === formData.course && rank <= college.closingRank && (formData.state === "Any" || college.state === formData.state) && college.annualFee <= maxFee).sort((a, b) => a.closingRank - b.closingRank || a.annualFee - b.annualFee);


    setResult(filtered);
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-4xl">
        <section className="text-center">
          <h3>ADMSSIONSHALA</h3>
          <p>find your future college</p>
        </section>
        <div className="flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="shadow w-full max-w-3xl"
          >
            <h3 className="text-center">Tell us about your</h3>

            <div className="grid grid-cols-2 p-5 gap-5">
              <div>
                <label className="block">Course</label>

                <select
                  className="border border-gray-500 p-2 w-full"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                >
                  <option value="B.Tech">B.Tech</option>
                  <option value="MBA">MBA</option>
                </select>
              </div>

              <div>
                <label className="block">Rank</label>

                <input
                  type="number"
                  min="1"
                  className="border border-gray-500 p-2 w-full"
                  name="rank"
                  value={formData.rank}
                  onChange={handleChange}
                />

                {error === "rank" && (
                  <p className="text-red-400">
                    Enter correct rank
                  </p>
                )}
              </div>

              <div>
                <label className="block">State</label>

                <select
                  className="border border-gray-500 p-2 w-full"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                >
                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block">Annual Fee</label>

                <input
                  type="number"
                  min="1"
                  className="border border-gray-500 p-2 w-full"
                  name="maxFee"
                  value={formData.maxFee}
                  onChange={handleChange}
                />

                {error === "maxFee" && (
                  <p className="text-red-400">
                    Enter correct Annual fee
                  </p>
                )}
              </div>

              <button
                className="border p-2 mt-2 col-span-2 mx-auto"
                type="submit"
              >
                Find Eligible College
              </button>
            </div>
          </form>
        </div>
      </main>

      <div className="mx-auto max-w-4xl mt-8">
        {searched && result.length === 0 && !error && (
          <div className="text-center">Data not found</div>
        )}

        {result.length > 0 &&
          result.map((item) => (
            <div
              key={item.id}
              className="shadow p-5 mb-5"
            >
              <h3>{item.name}</h3>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <h1>State</h1>
                  <p>{item.state}</p>
                </div>

                <div>
                  <h1>Course</h1>
                  <p>{item.course}</p>
                </div>

                <div>
                  <h1>Closing Rank</h1>
                  <p>{item.closingRank}</p>
                </div>

                <div>
                  <h1>Annual Fee</h1>
                  <p>{item.annualFee}</p>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Home;
