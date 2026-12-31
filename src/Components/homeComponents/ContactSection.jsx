
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle
} from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section className="bg-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Get In Touch
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Let's Plan Your Next
            <span className="text-blue-600"> Adventure</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Have questions or need assistance with your travel plans?
            Our team is always happy to help you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-10 items-stretch">

          {/* Contact Information */}
          <div className="bg-slate-900 rounded-2xl p-8 md:p-10 text-white">

            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="text-slate-300 mt-3 leading-7">
              Feel free to reach out to us. We would love to hear
              from you and help make your travel experience better.
            </p>

            <div className="space-y-7 mt-10">

              <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Email Us</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    support@tripplanner.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Call Us</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    +977 9800000000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Our Location</h4>
                  <p className="text-slate-300 text-sm mt-1">
                    Kathmandu, Nepal
                  </p>
                </div>
              </div>

            </div>

            <div className="border-t border-slate-700 mt-10 pt-6">
              <div className="flex items-center gap-2 text-blue-400">
                <MessageCircle size={20} />
                <span className="font-medium text-sm">
                  We're here to help you!
                </span>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-slate-50 border border-gray-200 rounded-2xl p-8 md:p-10">

            <h3 className="text-2xl font-bold text-slate-900">
              Send Us a Message
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Fill out the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
