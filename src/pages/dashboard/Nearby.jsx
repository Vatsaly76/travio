const Nearby = () => {
  const nearbyTravelers = [
    { id: 1, name: "Sarah Johnson", location: "2 km away", interests: "Adventure, Food" },
    { id: 2, name: "Mike Chen", location: "5 km away", interests: "Culture, Photography" },
    { id: 3, name: "Emma Davis", location: "8 km away", interests: "Backpacking, Nature" },
    { id: 4, name: "Alex Kumar", location: "12 km away", interests: "Luxury, Nightlife" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Nearby Travelers</h2>
      <p className="text-gray-600 mb-6">Connect with travelers in your area</p>
      
      <div className="space-y-4">
        {nearbyTravelers.map((traveler) => (
          <div
            key={traveler.id}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={`https://i.pravatar.cc/60?img=${traveler.id}`}
                  alt={traveler.name}
                  className="w-12 h-12 rounded-full border-2 border-yellow-400"
                />
                <div>
                  <h3 className="font-semibold">{traveler.name}</h3>
                  <p className="text-sm text-gray-600">{traveler.location}</p>
                  <p className="text-xs text-gray-500 mt-1">Interests: {traveler.interests}</p>
                </div>
              </div>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Nearby;
