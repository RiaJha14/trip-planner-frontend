
import React from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Adventure Traveler",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Planning my vacation has never been this easy. I could organize destinations, manage my budget and plan everything in one place.",
  },
  {
    name: "David Smith",
    role: "Frequent Traveler",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "The collaboration feature is amazing! My friends and I could plan our trip together without any confusion. Highly recommended!",
  },
  {
    name: "Emily Wilson",
    role: "Travel Enthusiast",
    image: "https://i.pravatar.cc/150?img=44",
    review:
      "I love how simple and organized this platform is. It helped me manage my travel expenses and enjoy my journey stress-free.",
  },
];

const TestimonialSection = () => {
  return (
    <section className="bg-slate-50 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            What Our Travelers
            <span className="text-blue-600"> Say</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Discover what travelers think about their experience
            with our trip planning platform.
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >

              {/* Quote Icon */}
              <div className="flex justify-between items-center">

                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                  <Quote size={24} />
                </div>

                <div className="flex gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      fill="currentColor"
                    />
                  ))}
                </div>

              </div>

              {/* Review */}
              <p className="text-gray-600 leading-7 mt-6 text-sm">
                "{item.review}"
              </p>

              {/* User Information */}
              <div className="flex items-center gap-4 mt-7 pt-5 border-t border-gray-100">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-slate-800">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default TestimonialSection;
