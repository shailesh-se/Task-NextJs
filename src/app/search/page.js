"use client";
import Link from "next/link";
import { useState } from "react";

export default function SearchUser() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!query.trim()) {
      setError("Please enter a name");
      setResults([]);
      return;
    }

    setError("");

    // Fetch all users
    const res = await fetch("https://dummyjson.com/users?limit=200");
    const data = await res.json();
    const allUsers = data.users;

    const q = query.toLowerCase();

    // STARTS WITH MATCH ONLY
    const matched = allUsers.filter((u) => {
      const first = u.firstName.toLowerCase();
      const last = u.lastName.toLowerCase();
      const full = `${u.firstName} ${u.lastName}`.toLowerCase();

      return (
        first.startsWith(q) ||
        last.startsWith(q) ||
        full.startsWith(q)
      );
    });

    if (matched.length === 0) {
      setError("User Not Found");
      setResults([]);
    } else {
      setResults(matched);
      setError("");
    }
  }

  return (
    <main className="p-6 max-w-xl mx-auto bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-950">
        Search Users by Name
      </h1>

      <div className="flex gap-3 mb-6 flex-col md:flex-row">
        <input
          type="text"
          placeholder="Enter name"
          className="flex-1 px-4 py-2 border rounded border-gray-950 text-emerald-950"
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-black"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {error && (
        <p className="text-red-600 text-center font-semibold mb-4">{error}</p>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((user) => (
            <Link
              key={user.id}
              href={`/users/${user.id}`}
              className="block bg-white p-5 text-gray-800 shadow rounded hover:shadow-xl transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={user.image}
                  className="w-16 h-16 rounded-full object-cover border"
                  alt="User image"
                />
                <div>
                  <h2 className="text-xl font-semibold">
                    {user.firstName} {user.lastName}
                  </h2>
                  <p>{user.email}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
