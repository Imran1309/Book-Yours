import React, { useState } from "react";
import MainFooter from "../components/layout/MainFooter";
import Navbar from "../components/layout/Navbar"

const photographersData = [
  {
    id: 1,
    name: "Ravi Lenswala",
    specialty: "Portrait & wedding specialist",
    distance: "2.4 km",
    experience: ["wedding photography", "portrait session"],
    price: 2000,
    rating: 4.8,
    img: "/img1.jpg",
  },
  {
    id: 2,
    name: "Ayesha",
    specialty: "Candid & baby shoot specialist",
    distance: "1.8 km",
    experience: ["candid moments", "baby portraits"],
    price: 1800,
    rating: 4.7,
    img: "/img2.jpg",
  },
  {
    id: 3,
    name: "Alexa",
    specialty: "Fashion & editorial photography",
    distance: "2.1 km",
    experience: ["fashion shoots", "editorial campaigns"],
    price: 3000,
    rating: 4.6,
    img: "/img3.jpg",
  },
  {
    id: 4,
    name: "Rohan",
    specialty: "Wedding & cinematic videographer",
    distance: "3.2 km",
    experience: ["cinematic shots", "wedding films"],
    price: 2500,
    rating: 4.9,
    img: "/img4.jpg",
  },
  {
    id: 5,
    name: "Arjun",
    specialty: "Documentary & travel filmmaker",
    distance: "4.5 km",
    experience: ["travel films", "mini-docs"],
    price: 2200,
    rating: 4.3,
    img: "/img5.jpg",
  },
  {
    id: 6,
    name: "Sneha",
    specialty: "Pre-wedding & lifestyle photographer",
    distance: "1.3 km",
    experience: ["pre-wedding", "lifestyle portraits"],
    price: 2000,
    rating: 4.7,
    img: "/img6.jpg",
  },
];

const categories = [
  "Wedding photography",
  "Portrait sessions",
  "Product photography",
  "Event videography",
  "Social media reels",
];

const PhotographerCard = ({ p }) => (
  <div className="bg-[#191919] rounded-xl p-4 shadow text-white flex flex-col">
    <div className="h-48 w-full rounded-md bg-gray-700 mb-4 overflow-hidden">
      <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
    </div>
    <div className="font-semibold text-lg">{p.name}</div>
    <div className="text-sm text-gray-300 mt-1">{p.specialty}</div>
    <div className="flex items-center text-xs text-gray-400 my-1">
      <span className="mr-2">&#x1F4CD;</span>
      {p.distance} from you
    </div>
    <div className="flex flex-wrap mb-2">
      {p.experience.map((tag, i) => (
        <span
          key={i}
          className="bg-[#232323] text-xs rounded px-2 py-1 mr-2 mb-1"
        >
          {tag}
        </span>
      ))}
    </div>
    <div className="flex items-center text-yellow-400 my-1 text-sm">
      <span className="material-icons text-base mr-1">&#9733;</span>
      {p.rating.toFixed(1)}
    </div>
    <div className="flex justify-between items-center mt-auto">
      <span className="text-xs text-gray-400">FROM</span>
      <span className="font-medium">₹{p.price}/hr</span>
      <button className="bg-[#b8a26d] text-black rounded-md px-4 py-2 ml-4 text-xs font-bold">
        VIEW PROFILE
      </button>
    </div>
  </div>
);

export default function PhotographerSearch() {
  const [filter, setFilter] = useState({
    price: [1000, 20000],
    rating: null,
    gender: null,
    category: [],
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#111] font-sans px-4 py-6">
        {/* Header: Search Bar and Dates */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-wrap md:flex-nowrap items-center bg-[#1d1d1d] rounded-xl p-4 gap-4">
            <input
              className="flex-1 bg-transparent border border-[#b8a26d] rounded-md px-3 py-2 text-white"
              placeholder="Hyderabad"
            />
            <input
              type="date"
              className="bg-transparent border border-[#b8a26d] rounded-md px-3 py-2 text-white"
              placeholder="Start date"
            />
            <input
              type="date"
              className="bg-transparent border border-[#b8a26d] rounded-md px-3 py-2 text-white"
              placeholder="End date"
            />
            <button className="bg-[#b8a26d] text-black px-4 py-2 rounded font-bold">
              Search Again
            </button>
          </div>
        </div>
        {/* Main Content */}
        <div className="flex gap-8 max-w-7xl mx-auto">
          {/* Filters */}
          <section className="w-72 shrink-0 bg-[#191919] p-6 rounded-xl hidden md:block">
            <div className="text-lg font-semibold text-[#b8a26d] mb-2">
              Filters
            </div>
            <div className="mb-4">
              {categories.map((c, i) => (
                <div key={c} className="flex items-center mb-1">
                  <input
                    type="checkbox"
                    id={"cat" + i}
                    className="mr-2 accent-[#b8a26d]"
                  />
                  <label htmlFor={"cat" + i} className="text-gray-300">
                    {c}
                  </label>
                </div>
              ))}
            </div>
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-1">Price</div>
              <input
                type="range"
                min={1000}
                max={20000}
                className="w-full accent-[#b8a26d]"
              />
            </div>
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-1">Rating</div>
              {[5, 4, 3, 2, 1].map((r) => (
                <div key={r} className="flex items-center mb-1">
                  <input
                    type="radio"
                    name="rating"
                    className="mr-2 accent-[#b8a26d]"
                  />
                  <span className="text-gray-300">{r} STAR</span>
                </div>
              ))}
            </div>
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-1">
                Gender preference
              </div>
              <div>
                <input
                  type="radio"
                  name="gender"
                  className="mr-2 accent-[#b8a26d]"
                />
                <span className="text-gray-300">Male</span>
              </div>
              <div>
                <input
                  type="radio"
                  name="gender"
                  className="mr-2 accent-[#b8a26d]"
                />
                <span className="text-gray-300">Female</span>
              </div>
              <div>
                <input
                  type="radio"
                  name="gender"
                  className="mr-2 accent-[#b8a26d]"
                  defaultChecked
                />
                <span className="text-gray-300">No preference</span>
              </div>
            </div>
            <button className="bg-[#b8a26d] text-black px-3 py-2 rounded mb-2 w-full font-bold">
              Apply Filter
            </button>
            <button className="w-full text-xs text-gray-400 underline">
              Reset all
            </button>
          </section>
          {/* Photographers Grid */}
          <section className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photographersData.map((p) => (
                <PhotographerCard key={p.id} p={p} />
              ))}
            </div>
            {/* Load More Button */}
            <div className="flex justify-center mt-8">
              <button className="bg-[#b8a26d] text-black px-6 py-2 rounded font-bold">
                LOAD MORE
              </button>
            </div>
            {/* No Results section */}
            <div className="mt-8 text-center">
              <div className="text-lg text-white mb-4">
                No results? Try expanding your search
              </div>
              <div className="flex justify-center gap-2">
                <button className="bg-[#232323] text-[#b8a26d] px-4 py-2 rounded">
                  Remove filters
                </button>
                <button className="bg-[#232323] text-[#b8a26d] px-4 py-2 rounded">
                  Expand distance
                </button>
                <button className="bg-[#232323] text-[#b8a26d] px-4 py-2 rounded">
                  All categories
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
      <MainFooter />
    </>
  );
}
