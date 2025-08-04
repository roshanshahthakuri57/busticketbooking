import React from 'react';

const About = () => {
  const stats = [
    { number: "50,000+", label: "Happy Customers", icon: "😊" },
    { number: "100+", label: "Bus Routes", icon: "🚌" },
    { number: "5+", label: "Years Experience", icon: "⭐" },
    { number: "24/7", label: "Customer Support", icon: "🛟" }
  ];

  const values = [
    {
      icon: "🎯",
      title: "Reliability",
      description: "We ensure on-time departures and arrivals, providing dependable transportation services you can count on."
    },
    {
      icon: "🛡️",
      title: "Safety First",
      description: "Your safety is our top priority. All our partner buses meet strict safety standards and regulations."
    },
    {
      icon: "💎",
      title: "Quality Service",
      description: "We maintain high service standards with comfortable buses, professional drivers, and excellent customer care."
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We're committed to reducing our environmental impact through eco-friendly practices and modern fleet."
    }
  ];

  const team = [
    {
      name: "Roshan shah thakuri",
      position: "Founder & CEO",
      image: "👨‍💼",
      bio: "10+ years in transportation industry, passionate about revolutionizing bus travel in Nepal."
    },
    {
      name: "bikash shah",
      position: "Operations Manager",
      image: "👩‍💼",
      bio: "Expert in logistics and customer service, ensuring smooth operations across all routes."
    },
    {
      name: "subash shah",
      position: "Technology Lead",
      image: "👨‍💻",
      bio: "Leading our digital transformation with cutting-edge booking systems and mobile apps."
    },
    {
      name: "saytam sharma",
      position: "Customer Relations",
      image: "👩‍🎓",
      bio: "Dedicated to providing exceptional customer support and resolving travel concerns."
    }
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing bus travel in Nepal by providing a seamless, 
            reliable, and user-friendly booking platform that connects travelers 
            with the best transportation options across the country.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide accessible, reliable, and comfortable bus transportation 
              services that connect people across Nepal. We strive to make travel 
              booking simple, secure, and stress-free for everyone.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🔮</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become Nepal's leading digital transportation platform, setting 
              industry standards for safety, reliability, and customer satisfaction 
              while contributing to sustainable travel solutions.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Our Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Founded in 2019, our journey began with a simple observation: 
                  bus booking in Nepal was often complicated, unreliable, and 
                  lacked transparency. We saw an opportunity to transform this 
                  experience through technology.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  What started as a small startup has grown into a trusted platform 
                  serving thousands of customers daily. Our commitment to innovation, 
                  customer satisfaction, and safety has been the cornerstone of our success.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, we're proud to connect travelers across Nepal with reliable, 
                  comfortable, and affordable transportation options, making travel 
                  accessible to everyone.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Easy online booking system
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Real-time bus tracking
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Secure payment options
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    24/7 customer support
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Verified bus operators
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Competitive pricing
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>



        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Travel with Us?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join thousands of satisfied customers who trust us for their travel needs.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Book Your Journey Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
