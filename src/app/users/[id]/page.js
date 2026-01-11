import Link from "next/link";

export default async function UserDetails(props) {
  const { id } = await props.params;

  const res = await fetch(`https://dummyjson.com/users/${id}`);
  const user = await res.json();

  // If API fails
  if (!user?.id) {
    return (
      <main className="min-h-screen bg-gray-100 p-6 text-center text-red-600 font-semibold">
        User not found.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-gray-800">

        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-block bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition shadow"
          >
            Back
          </Link>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <img
            src={`${user.image}?size=25x25`}
            alt={user.firstName}
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-300 shadow-md"
          />
        </div>

        {/* Name */}
        <h1 className="text-3xl font-bold text-center text-blue-900">
          {user.firstName} {user.maidenName} {user.lastName}
        </h1>

        <p className="text-center text-gray-600">{user.email}</p>

        <div className="my-6 border-t border-gray-300"></div>

        {/* Details Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">Basic Info</h2>
            <p><span className="font-semibold">Age:</span> {user.age}</p>
            <p><span className="font-semibold">Gender:</span> {user.gender}</p>
            <p><span className="font-semibold">Phone:</span> {user.phone}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">Address</h2>
            <p><span className="font-semibold">City:</span> {user.address?.city || "Unknown"}</p>
            <p><span className="font-semibold">State:</span> {user.address?.state || "Unknown"}</p>
            <p><span className="font-semibold">ZIP:</span> {user.address?.postalCode || "Unknown"}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">Company</h2>
            <p><span className="font-semibold">Name:</span> {user.company?.name}</p>
            <p><span className="font-semibold">Title:</span> {user.company?.title}</p>
            <p><span className="font-semibold">Department:</span> {user.company?.department}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">Location</h2>
            <p><span className="font-semibold">Latitude:</span> {user.address?.coordinates?.lat}</p>
            <p><span className="font-semibold">Longitude:</span> {user.address?.coordinates?.lng}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
