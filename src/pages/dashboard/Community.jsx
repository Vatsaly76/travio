const Community = () => {
  const posts = [
    {
      id: 1,
      author: "Jessica Lee",
      time: "2 hours ago",
      content: "Just got back from an amazing trip to Iceland! The Northern Lights were spectacular. Anyone planning to visit?",
      likes: 24,
      comments: 5,
    },
    {
      id: 2,
      author: "David Martinez",
      time: "5 hours ago",
      content: "Looking for travel buddies for a Southeast Asia backpacking trip next month. DM me if interested!",
      likes: 18,
      comments: 12,
    },
    {
      id: 3,
      author: "Rachel Wong",
      time: "1 day ago",
      content: "Pro tip: Always book your accommodation at least 2 weeks in advance during peak season. Saved me so much hassle in Barcelona!",
      likes: 45,
      comments: 8,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Community</h2>
      <p className="text-gray-600 mb-6">Share your experiences and connect with fellow travelers</p>
      
      {/* Create Post */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <textarea
          placeholder="Share your travel story or ask a question..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-3 h-20"
        />
        <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold">
          Post
        </button>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={`https://i.pravatar.cc/50?img=${post.id + 10}`}
                alt={post.author}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-semibold">{post.author}</h3>
                <p className="text-xs text-gray-500">{post.time}</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-3">{post.content}</p>
            
            <div className="flex items-center space-x-6 text-gray-600 text-sm">
              <button className="hover:text-yellow-500">❤️ {post.likes} Likes</button>
              <button className="hover:text-yellow-500">💬 {post.comments} Comments</button>
              <button className="hover:text-yellow-500">🔗 Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
