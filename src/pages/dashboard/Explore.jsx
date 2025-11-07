const Explore = () => {
  const destinations = [
    { id: 1, name: "Paris, France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400" },
    { id: 2, name: "Tokyo, Japan", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400" },
    { id: 3, name: "New York, USA", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400" },
    { id: 4, name: "Bali, Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
    { id: 5, name: "London, UK", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400" },
    { id: 6, name: "Dubai, UAE", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Explore Destinations</h2>
      <p className="text-gray-600 mb-6">Discover amazing places and plan your next adventure</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((dest) => (
          <div
            key={dest.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden cursor-pointer"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{dest.name}</h3>
              <button className="mt-2 text-yellow-500 hover:text-yellow-600 font-medium">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
