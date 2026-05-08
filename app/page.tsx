"use client";

import Link from "next/link";
import { useState } from "react";
import { colleges } from "./lib/data";
import CollegeCard from "./components/CollegeCard";
import Navbar from "./components/Navbar";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredColleges = colleges.filter((college) =>
    college.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center">
        College Finder
      </h1>

      <div className="flex justify-center mb-6">
        <Link href="/compare">
          <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
            Compare Colleges
          </button>
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search college..."
        className="w-full p-3 border rounded-lg mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredColleges.map((college) => (
          <CollegeCard
            key={college.id}
            college={college}
          />
        ))}
      </div>
      </div>
    </>
  );
}