import { NavLink, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const DashboardLayout = () => {

  const navigate = useNavigate();
  const backtoLanding = () => {
    navigate("/");
  }

  const tabs = [
    { name: "Explore", path: "/dashboard/explore" },
    { name: "My Trips", path: "/dashboard/my-trips" },
    { name: "Nearby", path: "/dashboard/nearby" },
    { name: "Community", path: "/dashboard/community" },
    { name: "Profile", path: "/dashboard/profile" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-white shadow-lg">
        <h1 onClick={backtoLanding} className="text-2xl font-bold p-6 text-yellow-500 cursor-pointer">Travio</h1>
        <nav className="flex flex-col">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isActive }) =>
                `px-6 py-3 text-gray-700 hover:bg-yellow-100 ${
                  isActive ? "bg-yellow-200 font-semibold" : ""
                }`
              }
            >
              {tab.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
          <input
            type="text"
            placeholder="Search trips or travelers..."
            className="border border-gray-300 rounded-full px-4 py-2 w-1/2"
          />
          <div className="flex items-center space-x-4">
            <button className="text-gray-600">🔔</button>
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* Outlet for nested pages */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
