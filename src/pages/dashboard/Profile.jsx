const Profile = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-4 mb-6">
          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="w-20 h-20 rounded-full border-2 border-yellow-400"
          />
          <div>
            <h3 className="text-xl font-semibold">Your Name</h3>
            <p className="text-gray-600">Traveler · Adventurer</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea
              placeholder="Tell us about yourself..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              placeholder="Your city, country"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>
          
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold mt-4">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
