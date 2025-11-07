import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const goToLanding = () => {
        navigate("/");
    }
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-transparent text-white absolute top-0 w-full z-10">
      <h1 onClick={goToLanding} className="text-2xl font-bold cursor-pointer">Travio</h1>
      <div className="space-x-4">
        <button className="hover:text-yellow-300">Login</button>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
