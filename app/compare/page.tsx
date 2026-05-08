import Navbar from "../components/Navbar";
import { colleges } from "../lib/data";

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">
        Compare Colleges
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {colleges.map((college) => (
          <div
            key={college.id}
            className="border rounded-xl p-5 shadow"
          >
            <h2 className="text-2xl font-bold mb-2">
              {college.name}
            </h2>

            <p className="mb-2">
              📍 {college.location}
            </p>

            <p>⭐ Rating: 4.{college.id}</p>

            <p>💰 Fees: ₹2,00,000</p>
          </div>
        ))}
      </div>
      </div>
    </>
  );
}