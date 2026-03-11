import React, { useState } from 'react';
import {
  Menu, X, Calendar, MapPin, Clock, ChevronRight,
  Mail, Phone, Play, Camera, ArrowRight, Facebook, Twitter, Instagram
} from 'lucide-react';

// --- MOCK DATA ---
const newsData = [
  { id: 1, title: 'Historic Wage Increase Negotiated', category: 'Announcements', date: 'March 8, 2026', excerpt: 'After weeks of negotiation, we have secured a 15% wage increase across all departments starting next quarter.', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Annual General Meeting Highlights', category: 'Updates', date: 'March 1, 2026', excerpt: 'Review the key takeaways and strategic goals outlined during our AGM last weekend.', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Community Food Drive Success', category: 'Community', date: 'February 20, 2026', excerpt: 'Thank you to all members who contributed to our seasonal food drive. We raised over 2,000 lbs of food.', image: 'https://images.unsplash.com/photo-1593113589914-07599019ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'New Safety Protocols Initiated', category: 'Updates', date: 'February 15, 2026', excerpt: 'Please review the updated safety guidelines that go into effect immediately across all work sites.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const eventsData = [
  { id: 1, title: 'Spring Organizing Workshop', date: '2026-04-12', day: '12', month: 'Apr', time: '10:00 AM - 2:00 PM', location: 'Union Hall, Main Room', description: 'Join us for a comprehensive workshop on grassroots organizing and member engagement.' },
  { id: 2, title: 'City Council Labor Hearing', date: '2026-04-18', day: '18', month: 'Apr', time: '6:00 PM - 8:00 PM', location: 'City Hall Annex', description: 'Show your support as our leadership testifies on the new worker protection bill.' },
  { id: 3, title: 'Annual Labor Day Picnic Planning', date: '2026-05-02', day: '02', month: 'May', time: '5:30 PM', location: 'Community Center', description: 'Open committee meeting to plan this year’s community picnic and rally.' },
];

const galleryPhotos = [
  'https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
];

const leadershipData = [
  { name: 'Sarah Jenkins', role: 'President', bio: 'Sarah has been advocating for workers rights for over 15 years.' },
  { name: 'David Chen', role: 'Vice President', bio: 'David specializes in contract negotiations and safety regulations.' },
  { name: 'Maria Rodriguez', role: 'Treasurer', bio: 'Maria ensures transparent and effective use of union dues.' },
  { name: 'James Washington', role: 'Secretary', bio: 'James handles member communications and internal organization.' },
];

// --- COMPONENTS ---

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }: ButtonProps) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-blue-900 text-white hover:bg-blue-800 focus:ring-blue-900",
    outline: "border-2 border-slate-900 text-slate-900 hover:bg-slate-50 focus:ring-slate-900",
    ghost: "text-slate-600 hover:text-blue-900 hover:bg-slate-50"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- PAGES ---

const HomePage = ({ navigate }: { navigate: (page: string) => void }) => (
  <div className="space-y-24 pb-24">
    {/* Hero Section */}
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 max-w-7xl mx-auto text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6">
        United for <span className="text-blue-900">Fairness.</span>
      </h1>
      <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-10 font-light">
        We stand together to advocate for fair wages, safe working conditions, and respect for all workers in our community.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={() => navigate('news')}>Read Latest News</Button>
        <Button variant="outline" onClick={() => navigate('about')}>Learn About Us</Button>
      </div>
    </section>

    {/* Latest News Preview */}
    <section className="px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-4">
        <h2 className="text-3xl font-semibold text-slate-900">Latest News</h2>
        <button onClick={() => navigate('news')} className="text-blue-900 font-medium hover:underline flex items-center">
          View All <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {newsData.slice(0, 2).map((news) => (
          <div key={news.id} className="group cursor-pointer" onClick={() => navigate('news')}>
            <div className="aspect-video overflow-hidden bg-slate-100 mb-4">
              <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex items-center gap-3 mb-2 text-sm text-slate-500">
              <span className="text-blue-900 font-medium">{news.category}</span>
              <span>•</span>
              <span>{news.date}</span>
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">{news.title}</h3>
            <p className="text-slate-600">{news.excerpt}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Featured Video & Events Preview */}
    <section className="bg-slate-50 py-24">
      <div className="px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        {/* Featured Video */}
        <div>
          <h2 className="text-3xl font-semibold text-slate-900 mb-8 flex items-center">
            <Play className="w-6 h-6 mr-3 text-blue-900" /> Featured Video
          </h2>
          <div className="aspect-video bg-slate-200 w-full shadow-lg">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1"
              title="Union Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen>
            </iframe>
          </div>
          <p className="mt-4 text-slate-600">Watch our leadership discuss the upcoming contract negotiations and what it means for you.</p>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-semibold text-slate-900 flex items-center">
              <Calendar className="w-6 h-6 mr-3 text-blue-900" /> Upcoming Events
            </h2>
            <button onClick={() => navigate('events')} className="text-blue-900 font-medium hover:underline text-sm">
              All Events
            </button>
          </div>
          <div className="space-y-6">
            {eventsData.slice(0, 3).map((event) => (
              <div key={event.id} className="flex gap-6 items-start bg-white p-4 shadow-sm border border-gray-100">
                <div className="flex flex-col items-center justify-center bg-blue-50 text-blue-900 min-w-[70px] py-2 px-4 border border-blue-100 text-center">
                  <span className="text-xs uppercase font-bold tracking-wider">{event.month}</span>
                  <span className="text-2xl font-bold">{event.day}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>
                  <div className="text-sm text-slate-500 mt-1 flex flex-col sm:flex-row sm:gap-4">
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {event.time}</span>
                    <span className="flex items-center mt-1 sm:mt-0"><MapPin className="w-3 h-3 mr-1" /> {event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const NewsPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Announcements', 'Updates', 'Community'];

  const filteredNews = filter === 'All' ? newsData : newsData.filter(n => n.category === filter);

  return (
    <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">News & Updates</h1>
        <p className="text-lg text-slate-600">Stay informed about the latest union activities, negotiations, and community outreach.</p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-sm font-medium transition-colors border ${filter === cat
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-600 border-gray-200 hover:border-slate-400'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredNews.map((news) => (
          <article key={news.id} className="flex flex-col bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-video overflow-hidden bg-slate-100">
              <img src={news.image} alt={news.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                <span className="bg-blue-50 text-blue-900 px-2 py-1 font-medium">{news.category}</span>
                <span>{news.date}</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{news.title}</h3>
              <p className="text-slate-600 text-sm mb-6 flex-grow">{news.excerpt}</p>
              <button className="text-blue-900 font-medium hover:underline text-sm flex items-center mt-auto">
                Read Full Story <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="py-12 text-center text-slate-500">No news found in this category.</div>
      )}
    </div>
  );
};

const EventsPage = () => (
  <div className="pt-12 pb-24 px-6 max-w-5xl mx-auto">
    <div className="mb-12 border-b border-gray-200 pb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Event Calendar</h1>
      <p className="text-lg text-slate-600">Join us at our upcoming meetings, workshops, and rallies.</p>
    </div>

    <div className="space-y-8">
      {eventsData.map((event) => (
        <div key={event.id} className="flex flex-col md:flex-row gap-6 md:gap-10 bg-white p-6 md:p-8 border border-gray-200 shadow-sm hover:border-blue-200 transition-colors">

          {/* Calendar Date Block */}
          <div className="flex-shrink-0 flex flex-row md:flex-col items-center justify-center bg-slate-50 border border-gray-200 md:w-32 py-4 px-6 md:py-6">
            <span className="text-sm font-bold text-blue-900 uppercase tracking-widest mr-2 md:mr-0 md:mb-1">{event.month}</span>
            <span className="text-3xl md:text-5xl font-light text-slate-900">{event.day}</span>
          </div>

          {/* Event Details */}
          <div className="flex-grow">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">{event.title}</h2>
            <div className="flex flex-wrap gap-y-2 gap-x-6 text-slate-600 mb-4 text-sm font-medium">
              <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-blue-900" /> {event.time}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-blue-900" /> {event.location}</span>
            </div>
            <p className="text-slate-600 mb-6">{event.description}</p>
            <Button variant="outline" className="text-sm py-2 px-4">View Details & RSVP</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GalleryPage = () => (
  <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto">
    <div className="mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Media Gallery</h1>
      <p className="text-lg text-slate-600">Photos and videos from our recent events and actions.</p>
    </div>

    {/* Photo Grid */}
    <div className="mb-16">
      <h2 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center border-b border-gray-200 pb-3">
        <Camera className="w-5 h-5 mr-3 text-blue-900" /> Photos
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {galleryPhotos.map((src, idx) => (
          <div key={idx} className="aspect-square bg-slate-100 overflow-hidden cursor-pointer group">
            <img
              src={src}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </div>

    {/* Video Grid */}
    <div>
      <h2 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center border-b border-gray-200 pb-3">
        <Play className="w-5 h-5 mr-3 text-blue-900" /> Videos
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-video bg-slate-200 w-full shadow-md">
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=1" title="Video 1" frameBorder="0" allowFullScreen></iframe>
        </div>
        <div className="aspect-video bg-slate-200 w-full shadow-md">
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/jNQXAC9IVRw?controls=1" title="Video 2" frameBorder="0" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  </div>
);

const AboutPage = () => (
  <div className="pt-12 pb-24 px-6 max-w-5xl mx-auto space-y-20">
    <section>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">About Our Union</h1>
      <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
        <p>
          Founded in 1998, the Local Workers Union has been at the forefront of advocating for fair labor practices, equitable compensation, and safe working environments for thousands of members across the region.
        </p>
        <p>
          Our mission is simple: to ensure that every worker is treated with dignity and respect. We believe that through collective action and solidarity, we can build a more just economy that works for everyone, not just a privileged few.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-900 p-6 my-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-2 mt-0">Our Core Values</h3>
          <ul className="list-disc pl-5 m-0 space-y-2">
            <li><strong>Solidarity:</strong> We are stronger together.</li>
            <li><strong>Integrity:</strong> We act with transparency and accountability.</li>
            <li><strong>Justice:</strong> We fight for what is right, fair, and equitable.</li>
            <li><strong>Community:</strong> We support the neighborhoods where we live and work.</li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h2 className="text-3xl font-semibold text-slate-900 mb-8 border-b border-gray-200 pb-4">Union Leadership</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        {leadershipData.map((leader, idx) => (
          <div key={idx} className="flex gap-4 p-6 bg-white border border-gray-100 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-xl font-bold text-slate-500">
              {leader.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">{leader.name}</h3>
              <p className="text-blue-900 font-medium text-sm mb-2">{leader.role}</p>
              <p className="text-slate-600 text-sm">{leader.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const ContactPage = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for reaching out. We will get back to you soon.');
  };

  return (
    <div className="pt-12 pb-24 px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Contact Us</h1>
        <p className="text-lg text-slate-600">Have questions, need support, or want to get involved? Reach out to us.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        {/* Contact Info */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-slate-50 p-8 border border-gray-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-6">Union Office</h3>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-900 mt-1 mr-4" />
                <div>
                  <p className="font-medium text-slate-900">Address</p>
                  <p className="text-slate-600">123 Solidarity Way, Suite 400<br />Metropolis, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-5 h-5 text-blue-900 mt-1 mr-4" />
                <div>
                  <p className="font-medium text-slate-900">Phone</p>
                  <p className="text-slate-600">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-5 h-5 text-blue-900 mt-1 mr-4" />
                <div>
                  <p className="font-medium text-slate-900">Email</p>
                  <p className="text-slate-600">info@localworkersunion.org</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-3 bg-white p-8 md:p-10 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                <input type="text" required className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                <input type="text" required className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input type="email" required className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
              <select className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors bg-white">
                <option>General Inquiry</option>
                <option>Membership Support</option>
                <option>Press/Media</option>
                <option>Report a Workplace Issue</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
              <textarea required rows={5} className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition-colors resize-none"></textarea>
            </div>
            <Button type="submit" className="w-full md:w-auto">Submit Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- MAIN LAYOUT & ROUTING ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (page: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'news', label: 'News' },
    { id: 'events', label: 'Events' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage navigate={navigate} />;
      case 'news': return <NewsPage />;
      case 'events': return <EventsPage />;
      case 'gallery': return <GalleryPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-blue-100 selection:text-blue-900">

      {/* Navigation */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => navigate('home')}
          >
            <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center font-bold text-xl mr-3 group-hover:bg-blue-900 transition-colors">
              U
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Local Workers <span className="text-blue-900">Union</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`text-sm font-medium transition-colors hover:text-blue-900 ${currentPage === link.id ? 'text-blue-900 border-b-2 border-blue-900 pb-1' : 'text-slate-600'
                  }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-6 flex flex-col space-y-4">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`text-left text-lg font-medium py-2 border-b border-gray-50 ${currentPage === link.id ? 'text-blue-900' : 'text-slate-600'
                  }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">

          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-white text-slate-900 flex items-center justify-center font-bold mr-3">
                U
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Local Workers Union
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              Advocating for fair wages, safe conditions, and respect for all workers. Stand with us to build a better future.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => navigate('news')} className="hover:text-white transition-colors">News</button></li>
              <li><button onClick={() => navigate('events')} className="hover:text-white transition-colors">Events</button></li>
              <li><button onClick={() => navigate('contact')} className="hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; 2026 Local Workers Union. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}