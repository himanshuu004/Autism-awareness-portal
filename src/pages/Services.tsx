import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Speech Therapy for Autism",
      description: "Individualized speech therapy sessions designed specifically for children with autism spectrum disorder. Our therapists use evidence-based approaches to improve articulation, fluency, and overall communication skills.",
      features: [
        "Articulation and pronunciation therapy",
        "Voice and fluency training",
        "Oral motor exercises",
        "Breathing techniques",
        "Individual assessment and treatment planning"
      ],
      icon: "🗣️"
    },
    {
      title: "Language Therapy",
      description: "Comprehensive language development services focusing on receptive and expressive language skills. We help children understand and use language more effectively in their daily lives.",
      features: [
        "Vocabulary development",
        "Grammar and syntax training",
        "Comprehension skills",
        "Sentence structure improvement",
        "Language processing enhancement"
      ],
      icon: "💬"
    },
    {
      title: "Social Skills Therapy",
      description: "Group and individual sessions designed to improve social communication and interaction skills. Children learn to engage with peers and adults in meaningful ways.",
      features: [
        "Conversation skills training",
        "Non-verbal communication",
        "Peer interaction practice",
        "Emotional recognition and expression",
        "Problem-solving in social situations"
      ],
      icon: "👥"
    }
  ];

  return (
    <div className="py-16">
        <div className="container">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive speech therapy services tailored to meet the unique needs of each child with autism
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 bg-primary-50 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
                  </div>
                </div>
                <div className="md:w-2/3 p-8">
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What We Offer:</h3>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <section className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Therapy Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Initial Assessment</h3>
              <p className="text-gray-600 text-sm">
                Comprehensive evaluation of your child's communication skills and needs
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Treatment Planning</h3>
              <p className="text-gray-600 text-sm">
                Development of personalized therapy goals and intervention strategies
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Therapy Sessions</h3>
              <p className="text-gray-600 text-sm">
                Regular one-on-one or group sessions with our experienced therapists
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Progress Monitoring</h3>
              <p className="text-gray-600 text-sm">
                Ongoing assessment and adjustment of therapy approaches based on progress
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us today to schedule an initial consultation and learn more about how we can help your child.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/booking" 
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Book Consultation
            </a>
            <a 
              href="/contact" 
              className="bg-white hover:bg-gray-50 text-primary-600 font-bold py-3 px-6 rounded-lg border-2 border-primary-600 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
