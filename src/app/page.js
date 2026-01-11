import Link from "next/link";

export default async function Home() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-black">
        User List
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {data.users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={user.image}
              alt={user.firstName}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border"
            />

            <h2 className="text-xl font-semibold text-center text-blue-950">
              {user.firstName} {user.maidenName} {user.lastName}
            </h2>

            <p className="text-gray-600 text-center break-all">{user.email}</p>

            <div className="mt-4 text-center">
              <p className="text-gray-800">
                <span className="font-semibold">Phone:</span> {user.phone}
              </p>
              <p className="text-gray-800">
                <span className="font-semibold">City:</span>{" "}
                {user.address.city}
              </p>
            </div>

            <div className="mt-5 flex justify-center">
              <Link
                href={`/users/${user.id}`}
                className="font-semibold bg-gray-800 text-white px-4 py-2 rounded-3xl hover:bg-gray-900 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                Full Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
