import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    nationality: "",
    interests: [],
    travelStyle: "",
    languages: "",
  });

  const interestsList = [
    "Adventure",
    "Culture",
    "Food",
    "Luxury",
    "Backpacking",
    "Nightlife",
    "Road Trips",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleInterest = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    console.log("User Data:", formData);
    // Navigate to dashboard after completing onboarding
    navigate("/dashboard");
  };

  return (
    <div className="relative h-screen bg-cover bg-center flex justify-center items-center" style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}>
      <Navbar />
      <div className="flex justify-center items-center w-full h-full px-4 bg-black/50">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg ">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Step {step} of 3 – Profile Setup
        </h1>

        {/* STEP 1 - BASIC INFO */}
        {step === 1 && (
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
            <input
              type="text"
              name="nationality"
              placeholder="Nationality"
              value={formData.nationality}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>
        )}

        {/* STEP 2 - INTERESTS */}
        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold mb-3">Select your interests:</h2>
            <div className="flex flex-wrap gap-2">
              {interestsList.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full border ${
                    formData.interests.includes(interest)
                      ? "bg-yellow-400 text-black"
                      : "border-gray-400 text-gray-600"
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 - PREFERENCES */}
        {step === 3 && (
          <div className="space-y-4">
            <select
              name="travelStyle"
              value={formData.travelStyle}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Preferred Travel Style</option>
              <option>Solo</option>
              <option>Group</option>
              <option>Budget</option>
              <option>Luxury</option>
            </select>

            <input
              type="text"
              name="languages"
              placeholder="Languages Spoken"
              value={formData.languages}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <button
              onClick={prevStep}
              className="px-4 py-2 rounded-lg border border-gray-400"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <button
              onClick={nextStep}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Finish
            </button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default Onboarding;
