
import React from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  MapPinned,
  Users,
  Wallet,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const AboutSection = () => {
  const benefits = [
    "Plan your trips easily",
    "Manage your travel budget",
    "Collaborate with friends",
    "Explore new destinations"
  ];

  return (
    <section className="bg-slate-50 py-20 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            About Our Platform
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 leading-tight">
            Making Every Journey
            <span className="text-blue-600"> Memorable</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Our trip planner helps travelers organize their journeys
            without stress. From choosing destinations to managing
            expenses, we bring everything together in one place.
          </p>

          <p className="text-gray-600 mt-4 leading-7">
            Whether you are planning a solo adventure or a trip
            with friends, our platform makes travel planning
            simple, organized and enjoyable.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle2 className="text-blue-600 shrink-0" size={19} />
                <span className="text-slate-700 text-sm font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/trips"
            className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition duration-300"
          >
            Explore Trips
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right Content */}
        <div className="grid grid-cols-2 gap-4">

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
              <Compass size={25} />
            </div>
            <h3 className="font-bold text-slate-800 mt-4">
              Easy Planning
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-6">
              Organize your travel plans in one place.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition ">
            <div className="bg-green-100 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center">
              <Wallet size={25} />
            </div>
            <h3 className="font-bold text-slate-800 mt-4">
              Smart Budget
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-6">
              Keep your travel expenses under control.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
              <Users size={25} />
            </div>
            <h3 className="font-bold text-slate-800 mt-4">
              Team Travel
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-6">
              Plan and collaborate with your friends.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition ">
            <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-xl flex items-center justify-center">
              <MapPinned size={25} />
            </div>
            <h3 className="font-bold text-slate-800 mt-4">
              Explore Places
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-6">
              Discover destinations for your next adventure.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
