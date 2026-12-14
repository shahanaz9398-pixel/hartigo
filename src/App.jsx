
import { useMemo, useState } from 'react';
import './App.css';

const services = [
  {
    id: 1,
    name: 'Plumbing',
    title: 'Professional Plumbing',
    description: 'Repairs, installations and everyday plumbing solutions.',
    price: 'From ₹199',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=900&q=85',
    keywords: 'plumber tap leakage pipe bathroom drainage'
  },
  {
    id: 2,
    name: 'Electrical',
    title: 'Electrical Services',
    description: 'Reliable electrical repairs and home installations.',
    price: 'From ₹249',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=85',
    keywords: 'electrician wiring fan light switch repair'
  },
  {
    id: 3,
    name: 'Cleaning',
    title: 'Home Cleaning',
    description: 'Keep your home fresh, clean and comfortable.',
    price: 'From ₹299',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=85',
    keywords: 'cleaner cleaning house deep cleaning maid'
  },
  {
    id: 4,
    name: 'Painting',
    title: 'Painting & Interiors',
    description: 'Give your walls a fresh and beautiful finish.',
    price: 'Price on request',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&q=85',
    keywords: 'painter wall painting interior decoration'
  },
  {
    id: 5,
    name: 'Tutoring',
    title: 'Private Tutoring',
    description: 'Personal learning support for different subjects.',
    price: 'Price on request',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=85',
    keywords: 'tutor tuition teacher maths math science classes'
  },
  {
    id: 6,
    name: 'Home Care',
    title: 'Home Care Assistance',
    description: 'Everyday assistance and household support.',
    price: 'Price on request',
    location: 'Kurnool',
    image: 'https://images.unsplash.com/photo-1576765608866-5b51046452a5?w=900&q=85',
    keywords: 'caretaker home care elderly assistance'
  }
];

const categories = [
  'All Services',
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Painting',
  'Tutoring',
  'Home Care'
];

function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Services');

  const filteredServices = useMemo(() => {
    const words = search.toLowerCase().trim().split(/\s+/).filter(Boolean);

    return services.filter((service) => {
      const categoryMatch =
        activeCategory === 'All Services' ||
        service.name === activeCategory;

      const searchableText = [
        service.name,
        service.title,
        service.description,
        service.location,
        service.keywords
      ].join(' ').toLowerCase();

      const searchMatch = words.every((word) =>
        searchableText.includes(word)
      );

      return categoryMatch && searchMatch;
    });
  }, [search, activeCategory]);

  const selectCategory = (category) => {
    setActiveCategory(category);
    document.getElementById('services')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="brand" href="#">
          hartigo<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#services">Explore Services</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About Us</a>
        </nav>

        <button
          className="nav-button"
          onClick={() => alert('Customer account registration will be added in the next phase.')}
        >
          Get Started
        </button>
      </header>

      {/* HERO */}
      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              YOUR HOME. YOUR PEOPLE. YOUR NEIGHBOURHOOD.
            </div>

            <h1>
              Good help is
              <br />
              closer than
              <br />
              <span>you think.</span>
            </h1>

            <p className="hero-description">
              From everyday repairs to home essentials, discover
              reliable local professionals who make life easier.
            </p>

            <a href="#services" className="hero-button">
              Explore services <span>↗</span>
            </a>

            <div className="hero-note">
              <span className="note-dot"></span>
              Discover services in your neighbourhood
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=90"
              alt="Beautiful modern home interior"
            />

            <div className="image-caption">
              <span className="caption-small">MADE FOR EVERYDAY LIVING</span>
              <span className="caption-large">Your home, taken care of.</span>
            </div>

            <div className="floating-card">
              <div className="floating-icon">⌂</div>
              <div>
                <strong>Local help, made simple.</strong>
                <p>Find the service you need.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SEARCH */}
        <section className="search-section">
          <div className="search-intro">
            <span className="section-kicker">FIND YOUR SERVICE</span>
            <h2>What can we help you with?</h2>
          </div>

          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  document.getElementById('services')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }
              }}
              placeholder="Try 'leaking tap', 'house cleaning'..."
              aria-label="Search for a service"
            />
            <button
              onClick={() =>
                document.getElementById('services')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }
            >
              Search services <span>→</span>
            </button>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-kicker">THOUGHTFULLY CONNECTED</span>
              <h2>Services for everyday life.</h2>
              <p>Find the right professional for the things that matter.</p>
            </div>

            <span className="section-count">
              {filteredServices.length.toString().padStart(2, '0')} SERVICES
            </span>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? 'category active' : 'category'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="service-grid">
            {filteredServices.map((service) => (
              <article className="service-card" key={service.id}>
                <div className="service-image-wrap">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                    loading="lazy"
                  />
                  <span className="service-location">
                    <span>⌖</span> {service.location}
                  </span>
                </div>

                <div className="service-info">
                  <div className="service-card-top">
                    <span className="service-category">{service.name}</span>
                    <span className="service-arrow">↗</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="service-bottom">
                    <strong>{service.price}</strong>
                    <button
                      onClick={() =>
                        alert('Provider details and booking will be added in the next development phase.')
                      }
                    >
                      View details
                    </button>
                  </div>
                  <span className="sample-label">Sample service listing</span>
                </div>
              </article>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="empty-state">
              <h3>No matching services found.</h3>
              <p>Try another service name or choose a different category.</p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All Services');
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </section>

        {/* FEATURE SECTION */}
        <section className="feature-section" id="about">
          <div className="feature-image">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
              alt="Warm and welcoming home"
              loading="lazy"
            />
          </div>

          <div className="feature-content">
            <span className="section-kicker">A BETTER WAY TO FIND HELP</span>
            <h2>More time for what makes a house a home.</h2>
            <p>
              Hartigo brings everyday services closer to your doorstep.
              Find the help you need, explore your options and make
              everyday tasks a little easier.
            </p>
            <a href="#services" className="text-link">
              Discover Hartigo <span>→</span>
            </a>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-section" id="how-it-works">
          <div className="how-heading">
            <span className="section-kicker">SIMPLE BY DESIGN</span>
            <h2>Getting help should be easy.</h2>
            <p>Three simple steps to find the service you need.</p>
          </div>

          <div className="steps-grid">
            <div className="step">
              <span className="step-number">01</span>
              <h3>Find a service</h3>
              <p>Search for the help you need or explore available categories.</p>
            </div>

            <div className="step">
              <span className="step-number">02</span>
              <h3>Explore options</h3>
              <p>Discover service listings and compare the available options.</p>
            </div>

            <div className="step">
              <span className="step-number">03</span>
              <h3>Get things done</h3>
              <p>Choose the right service and arrange the help you need.</p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="#">
              hartigo<span>.</span>
            </a>
            <p>Help, just around the corner.</p>
          </div>

          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#how-it-works">How it works</a>
            <a href="#about">About</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Hartigo. All rights reserved.</span>
          <span>Built by Shahanaz Dudekula</span>
        </div>
      </footer>

    </div>
  );
}

export default App;
