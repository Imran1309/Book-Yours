import React, { useState } from "react";
import CreatorForm from "./CreatorForm";
import Creator from "./Creator";

const App = () => {
  const [profile, setProfile] = useState(null);

  const handleProfileSubmit = (data) => {
    // Add dummy gallery, packages, and reviews (optional)
    const newProfile = {
      ...data,
      gallery: [
        "https://picsum.photos/300/200?1",
        "https://picsum.photos/300/200?2",
        "https://picsum.photos/300/200?3",
      ],
      packages: [
        { name: "Basic Shoot", price: "$100" },
        { name: "Wedding Shoot", price: "$500" },
      ],
      reviews: [
        { user: "John Doe", comment: "Amazing work!" },
        { user: "Jane Smith", comment: "Very professional and creative." },
      ],
    };

    setProfile(newProfile);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!profile ? (
        <CreatorForm onSubmit={handleProfileSubmit} />
      ) : (
        <Creator profile={profile} />
      )}
    </div>
  );
};

export default App;
