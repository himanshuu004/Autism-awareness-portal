import React from 'react';

const Resources: React.FC = () => {
  const articles = [
    {
      title: "Understanding Autism and Communication Challenges",
      excerpt: "Learn about the unique communication patterns in children with autism and how early intervention can make a significant difference.",
      category: "Education",
      readTime: "5 min read",
      date: "March 15, 2024"
    },
    {
      title: "10 Speech Therapy Activities You Can Do at Home",
      excerpt: "Simple, effective activities parents can incorporate into daily routines to support their child's speech development.",
      category: "Activities",
      readTime: "8 min read",
      date: "March 10, 2024"
    },
    {
      title: "The Importance of Visual Supports in Communication",
      excerpt: "Discover how visual aids, schedules, and communication boards can enhance your child's ability to express themselves.",
      category: "Strategies",
      readTime: "6 min read",
      date: "March 5, 2024"
    },
    {
      title: "Building Social Skills Through Play",
      excerpt: "Explore how structured play activities can help children with autism develop essential social communication skills.",
      category: "Social Skills",
      readTime: "7 min read",
      date: "February 28, 2024"
    },
    {
      title: "Managing Sensory Challenges During Speech Therapy",
      excerpt: "Understanding and addressing sensory sensitivities that may impact your child's ability to participate in therapy sessions.",
      category: "Sensory",
      readTime: "9 min read",
      date: "February 20, 2024"
    },
    {
      title: "Transitioning from Non-Verbal to Verbal Communication",
      excerpt: "A parent's guide to supporting their child's journey from using alternative communication methods to spoken language.",
      category: "Development",
      readTime: "10 min read",
      date: "February 15, 2024"
    }
  ];

  const videos = [
    {
      title: "Introduction to Speech Therapy for Autism",
      description: "An overview of how speech therapy can help children with autism develop communication skills.",
      duration: "12:30",
      thumbnail: "🎥"
    },
    {
      title: "Home Practice Activities",
      description: "Demonstration of simple activities parents can do at home to support speech development.",
      duration: "15:45",
      thumbnail: "🏠"
    },
    {
      title: "Using Visual Supports",
      description: "Step-by-step guide to creating and using visual communication aids with your child.",
      duration: "18:20",
      thumbnail: "👁️"
    },
    {
      title: "Social Skills Group Activities",
      description: "Examples of group activities that help children practice social communication skills.",
      duration: "22:10",
      thumbnail: "👥"
    }
  ];

  const guides = [
    {
      title: "Communication Milestones Checklist",
      description: "Track your child's communication development with this comprehensive milestone checklist.",
      type: "PDF Guide",
      pages: "8 pages"
    },
    {
      title: "Visual Schedule Templates",
      description: "Ready-to-use templates for creating daily schedules and routine charts for your child.",
      type: "Printable",
      pages: "12 templates"
    },
    {
      title: "Speech Sound Development Guide",
      description: "Understanding typical speech sound development and when to seek professional help.",
      type: "Reference",
      pages: "6 pages"
    },
    {
      title: "Emergency Communication Cards",
      description: "Printable cards to help your child communicate basic needs in emergency situations.",
      type: "Emergency Kit",
      pages: "4 cards"
    }
  ];

  return (
    <div className="py-16">
        <div className="container">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resources & Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Educational content, tips, and guides to support your child's communication journey
          </p>
        </div>

        {/* Articles Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-primary-100 text-primary-800 text-sm font-medium px-2.5 py-0.5 rounded">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.date}</span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Videos Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Educational Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gray-100 p-8 text-center">
                  <div className="text-6xl mb-4">{video.thumbnail}</div>
                  <div className="w-full bg-gray-300 h-2 rounded-full mb-4">
                    <div className="bg-primary-600 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <p className="text-sm text-gray-600">Duration: {video.duration}</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{video.title}</h3>
                  <p className="text-gray-600 mb-4">{video.description}</p>
                  <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                    Watch Video
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Guides Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Downloadable Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{guide.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{guide.description}</p>
                <div className="space-y-2">
                  <p className="text-sm text-primary-600 font-medium">{guide.type}</p>
                  <p className="text-sm text-gray-500">{guide.pages}</p>
                  <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter for the latest articles, tips, and resources delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resources;
