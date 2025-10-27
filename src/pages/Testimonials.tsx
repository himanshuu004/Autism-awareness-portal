import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      child: "Emma, Age 5",
      content: "Prisha Foundation has been a blessing for our family. Emma went from being completely non-verbal to speaking in full sentences within 6 months. The therapists are incredibly patient and understanding, and they truly care about each child's progress.",
      rating: 5,
      progress: "From non-verbal to speaking in full sentences"
    },
    {
      name: "Michael Chen",
      child: "Alex, Age 7",
      content: "The social skills therapy has made such a difference in Alex's life. He's now able to make friends at school and participate in group activities. We're so grateful for the support and guidance we've received.",
      rating: 5,
      progress: "Improved social interaction and peer relationships"
    },
    {
      name: "Priya Patel",
      child: "Arjun, Age 4",
      content: "The team at Prisha Foundation understands autism like no other clinic we've been to. They've helped Arjun develop his communication skills while respecting his unique needs and sensory preferences.",
      rating: 5,
      progress: "Developed communication skills with sensory considerations"
    },
    {
      name: "David Rodriguez",
      child: "Sofia, Age 6",
      content: "Sofia's language development has improved dramatically since starting therapy here. The therapists work closely with us as parents, giving us tools and strategies to use at home. It's been a collaborative journey.",
      rating: 5,
      progress: "Significant language development and family support"
    },
    {
      name: "Jennifer Kim",
      child: "Liam, Age 8",
      content: "Liam was struggling with articulation and confidence. The speech therapy sessions have not only improved his speech clarity but also boosted his self-esteem. He now loves to read aloud and participate in class discussions.",
      rating: 5,
      progress: "Improved articulation and increased confidence"
    },
    {
      name: "Robert Thompson",
      child: "Maya, Age 5",
      content: "The progress Maya has made in just 8 months is incredible. She went from using only single words to having conversations with us. The therapists are skilled, compassionate, and truly dedicated to each child's success.",
      rating: 5,
      progress: "From single words to full conversations"
    }
  ];

  const successStories = [
    {
      title: "Emma's Journey to Communication",
      description: "Emma, a 4-year-old with autism, came to us completely non-verbal. Through intensive speech therapy and the use of augmentative communication devices, she now communicates her needs, wants, and feelings effectively.",
      milestones: [
        "Started with picture exchange communication",
        "Began using single words after 3 months",
        "Formed two-word phrases after 6 months",
        "Now speaks in full sentences after 12 months"
      ]
    },
    {
      title: "Alex's Social Breakthrough",
      description: "Alex struggled with social interactions and had difficulty making friends. Our social skills therapy program helped him develop the tools he needed to connect with his peers and build meaningful relationships.",
      milestones: [
        "Learned to make eye contact during conversations",
        "Developed turn-taking skills in group activities",
        "Started initiating play with other children",
        "Now has a close group of friends at school"
      ]
    },
    {
      title: "Arjun's Language Development",
      description: "Arjun had significant language delays and sensory sensitivities. Our specialized approach helped him overcome his challenges and develop strong communication skills while respecting his sensory needs.",
      milestones: [
        "Overcame sensory aversions to speech activities",
        "Expanded vocabulary from 20 to 200+ words",
        "Developed sentence structure and grammar",
        "Now participates actively in classroom discussions"
      ]
    }
  ];

  return (
    <div className="py-16">
        <div className="container">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Testimonials & Success Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from families whose lives have been transformed through our specialized speech therapy services
          </p>
        </div>

        {/* Testimonials Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Parents Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.child}</p>
                  <p className="text-sm text-primary-600 font-medium mt-1">{testimonial.progress}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Success Stories Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Success Stories</h2>
          <div className="space-y-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{story.title}</h3>
                <p className="text-lg text-gray-600 mb-6">{story.description}</p>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Milestones:</h4>
                  <ul className="space-y-2">
                    {story.milestones.map((milestone, milestoneIndex) => (
                      <li key={milestoneIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{milestone}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Child's Success Story?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join the many families who have seen remarkable progress in their children's communication skills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/booking" 
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Schedule Consultation
            </a>
            <a 
              href="/contact" 
              className="bg-white hover:bg-gray-50 text-primary-600 font-bold py-3 px-6 rounded-lg border-2 border-primary-600 transition-colors"
            >
              Learn More
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Testimonials;
