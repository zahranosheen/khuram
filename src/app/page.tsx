export default function HomePage() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Welcome to Book Haven</h1>
      <p className="text-lg mb-6">
        Discover a world of knowledge and stories. Your favorite books are just
        one click away!
      </p>
      <img
        src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
        alt="Books"
        className="mx-auto rounded-lg shadow-lg w-96 mb-6"
      />

      {/* Featured Books */}
      <h2 className="text-2xl font-semibold mb-4">Featured Books</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">The Great Gatsby</h3>
          <p className="text-gray-600">by F. Scott Fitzgerald</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">1984</h3>
          <p className="text-gray-600">by George Orwell</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Pride and Prejudice</h3>
          <p className="text-gray-600">by Jane Austen</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">To Kill a Mockingbird</h3>
          <p className="text-gray-600">by Harper Lee</p>
        </div>
      </div>
    </div>
  );
}
