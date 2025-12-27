// ======================= pages/Contact.jsx =======================
import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((old) => ({ ...old, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    axios
      .post("http://localhost:8080/api/contact/submit", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.message,
      })
      .then((response) => {
        if (response.data) {
          setStatus("Message sent successfully!");
          setFormData({ firstName: "", lastName: "", email: "", message: "" });
        } else {
          setStatus("Failed to send message.");
        }
      })
      .catch(() => setStatus("Server error."));
  };

  return (
    <div className="min-h-screen bg-white px-6 md:px-20 py-16">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center font-['Playfair_Display'] text-gray-900">
        Contact Me
      </h2>

      {/* Separator */}
      <div className="w-24 h-1 bg-gray-300 mx-auto mt-4 mb-12 rounded-full"></div>

      {/* Intro + Social */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-lg text-black font-['Inter']">
          Have a question, want to place an order, or need a custom painting? I
          would love to hear from you!
        </p>

        {/* Instagram Link */}
        <a
          href="https://www.instagram.com/pleasingarts22"
          target="_blank"
          className="mt-6 inline-block text-pink-600 font-semibold hover:underline text-lg"
        >
          Follow me on Instagram ❤️
        </a>
      </div>

      {/* Form */}
      <form
        className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-xl shadow-lg"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label className="block text-black font-medium mb-2 font-['Inter']">
              First Name *
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-gray-300 outline-none"
              placeholder="Enter your first name"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-black font-medium mb-2 font-['Inter']">
              Last Name *
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-gray-300 outline-none"
              placeholder="Enter your last name"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mt-6">
          <label className="block text-black font-medium mb-2 font-['Inter']">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-gray-300 outline-none"
            placeholder="Enter your email"
          />
        </div>

        {/* Message */}
        <div className="mt-6">
          <label className="block text-black font-medium mb-2 font-['Inter']">
            Message *
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-gray-300 outline-none"
            placeholder="Write your message here..."
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-8 w-full bg-gradient-to-b
    
    from-blue-950
    via-purple-950

    via-violet-950
    to-fuchsia-950 text-white py-3 rounded-lg text-lg font-semibold hover:bg-gray-900"
        >
          Submit
        </button>
        {status && (
          <p className="text-center mt-4 text-lg font-semibold text-gray-700">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
