import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">About SportsFit</h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xl text-gray-700 leading-relaxed">
              SportsFit is your premier destination for high-quality sports equipment and fitness gear. 
              We're passionate about helping athletes and fitness enthusiasts of all levels achieve their goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-gray-700">
                To provide top-quality sports equipment and gear that empowers athletes and fitness enthusiasts 
                to reach their full potential. We believe that everyone deserves access to the best equipment 
                to pursue their passion for sports and fitness.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
              <p className="text-gray-700">
                To be the leading online destination for sports equipment, known for our exceptional quality, 
                customer service, and commitment to supporting active lifestyles around the world.
              </p>
            </div>
          </div>
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-8">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
                <p className="text-gray-600">We source only the highest quality equipment from trusted brands.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
                <p className="text-gray-600">Quick and reliable delivery to get you back to your training.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-2xl">💬</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
                <p className="text-gray-600">Our team of sports enthusiasts is here to help you choose the right gear.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
