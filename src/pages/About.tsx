import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-16">
        <div className="container">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Prisha Foundation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated to transforming lives through specialized speech therapy for children with autism
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-4">
                At Prisha Foundation, we believe that every child deserves the opportunity to communicate effectively. 
                Our mission is to provide comprehensive, evidence-based speech therapy services that empower children 
                with autism spectrum disorder to express themselves, connect with others, and reach their full potential.
              </p>
              <p className="text-lg text-gray-600">
                We are committed to creating a supportive, nurturing environment where children feel safe to explore 
                their communication abilities while families receive the guidance and resources they need to support 
                their child's development.
              </p>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Values</h3>
                <ul className="text-left text-gray-600 space-y-2">
                  <li>• Compassion and understanding</li>
                  <li>• Evidence-based practices</li>
                  <li>• Individualized care</li>
                  <li>• Family-centered approach</li>
                  <li>• Continuous learning and growth</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Founder's Story */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Founder's Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-1">
                <div className="w-48 h-48 bg-primary-100 rounded-full mx-auto flex items-center justify-center">
                  <span className="text-6xl font-bold text-primary-600">Dr. P</span>
                </div>
              </div>
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Dr. Priya Sharma, M.S., CCC-SLP</h3>
                <p className="text-lg text-gray-600 mb-4">
                  With over 15 years of experience in speech-language pathology, Dr. Priya Sharma founded Prisha Foundation 
                  after witnessing the transformative power of specialized therapy for children with autism. Her journey began 
                  when she worked with her own nephew, who was diagnosed with autism at age 3.
                </p>
                <p className="text-lg text-gray-600">
                  "I saw firsthand how the right therapy approach could unlock a child's potential. That experience inspired me 
                  to create a clinic where every child receives personalized, compassionate care that addresses their unique 
                  communication needs."
                </p>
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Credentials:</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Master of Science in Speech-Language Pathology</li>
                    <li>• Certificate of Clinical Competence (CCC-SLP)</li>
                    <li>• Licensed Speech-Language Pathologist</li>
                    <li>• Specialized training in Autism Spectrum Disorders</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">AS</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Anita Singh, M.S., CCC-SLP</h3>
              <p className="text-primary-600 font-medium mb-2">Senior Speech Therapist</p>
              <p className="text-gray-600 text-sm">
                Specializes in early intervention and augmentative communication systems for children with autism.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">RK</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rajesh Kumar, M.S., CCC-SLP</h3>
              <p className="text-primary-600 font-medium mb-2">Language Therapist</p>
              <p className="text-gray-600 text-sm">
                Expert in language development and social communication skills for school-age children.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">SM</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sneha Mehta, M.S., CCC-SLP</h3>
              <p className="text-primary-600 font-medium mb-2">Social Skills Specialist</p>
              <p className="text-gray-600 text-sm">
                Focuses on pragmatic language skills and peer interaction development.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
