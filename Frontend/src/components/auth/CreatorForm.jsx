import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatorForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    about: "",
    equipment: "",
    packages: [],
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);   // send data up to App
    navigate("/creator-profile"); // redirect to profile page
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl space-y-4"
    >
      <h2 className="text-xl font-bold">Create Creator Profile</h2>

      <input
        type="text"
        name="name"
        placeholder="Creator Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />

      <input
        type="text"
        name="title"
        placeholder="Creator Title"
        value={formData.title}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />

      <textarea
        name="about"
        placeholder="About the Creator"
        value={formData.about}
        onChange={handleChange}
        className="w-full p-2 border rounded"
        rows="4"
      />

      <textarea
        name="equipment"
        placeholder="Equipment Details"
        value={formData.equipment}
        onChange={handleChange}
        className="w-full p-2 border rounded"
        rows="4"
      />

      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
      >
        Save Profile
      </button>
    </form>
  );
};

export default CreatorForm;
