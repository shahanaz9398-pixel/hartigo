
import { useState } from 'react'
import './App.css'

const categories = [
  { name: 'Plumber', symbol: 'PL' },
  { name: 'Electrician', symbol: 'EL' },
  { name: 'Cleaning', symbol: 'CL' },
  { name: 'Tutoring', symbol: 'TU' },
  { name: 'Home Care', symbol: 'HC' },
  { name: 'Painting', symbol: 'PT' },
  { name: 'Beauty', symbol: 'BY' },
  { name: 'More Services', symbol: '＋' },
]

const services = [
  {
    name: 'Home Plumbing',
    category: 'Plumber',
    description: 'Repairs, leaks and pipe installation',
    price: 'Starting at ₹199',
    rating: '4.8',
  },
  {
    name: 'Electrical Repairs',
    category: 'Electrician',
    description: 'Wiring, fans and electrical repairs',
    price: 'Starting at ₹249',
    rating: '4.9',
  },
  {
    name: 'Home Cleaning',
    category: 'Cleaning',
    description: 'Reliable home and room cleaning',
    price: 'Starting at ₹299',
    rating: '4.7',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.category.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      service.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">H</span>
          <span>HelpNear<span className="brand-ai"> AI</span></span>
        </a>

        <nav className="nav-links">
          <a href="#services">Explore Services</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="nav-actions">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">LOCAL HELP, MADE SIMPLE</span>
            <h1>
              The right help.
              <br />
              <span>Right around you.</span>
            </h1>
            <p>
              Find trusted local professionals for your everyday needs.
              Discover services, connect with providers and book with ease.
            </p>

            <div className="search-panel">
              <div className="search-field">
                <label>YOUR LOCATION</label>
                <input
                  type="text"
                  placeholder="Enter city or pincode"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="search-divider"></div>

              <div className="search-field">
                <label>WHAT DO YOU NEED?</label>
                <input
                  type="text"
                  placeholder="e.g. Plumber, electrician..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setSelectedCategory('All')
                  }}
                />
              </div>

              <button
                className="search-btn"
                onClick={() =>
                  document.getElementById('services').scrollIntoView({
                    behavior: 'smooth',
                  })
                }
              >
                Search
              </button>
            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              Discover services in your area
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-visual-card">
              <div className="visual-top">
                <span className="visual-label">YOUR LOCAL SERVICE HUB</span>
                <span className="visual-live">● LIVE</span>
              </div>
              <div className="visual-orbit">
                <div className="orbit-ring ring-one"></div>
                <div className="orbit-ring ring-two"></div>
                <div className="orbit-center">H</div>
                <span className="orbit-point point-one">PL</span>
                <span className="orbit-point point-two">EL</span>
                <span className="orbit-point point-three">CL</span>
                <span className="orbit-point point-four">TU</span>
              </div>
              <div className="visual-bottom">
                <div>
                  <strong>Help is closer than you think.</strong>
                  <small>One place. Many local services.</small>
                </div>
                <span className="visual-arrow">↗</span>
              </div>
            </div>
            <div className="floating-note">
              <span className="floating-icon">✓</span>
              <div>
                <strong>Simple booking</strong>
                <small>Connect with local providers</small>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT DO YOU NEED TODAY?</span>
              <h2>Explore services</h2>
              <p>Find the right professional for every task.</p>
            </div>
            <a href="#popular" className="text-link">View popular services ↗</a>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                className={`category-card ${
                  selectedCategory === category.name ? 'selected' : ''
                }`}
                key={category.name}
                onClick={() => {
                  if (category.name === 'More Services') {
                    setSelectedCategory('All')
                    setSearch('')
                  } else {
                    setSelectedCategory(category.name)
                    setSearch('')
                  }
                }}
              >
                <span className="category-symbol">{category.symbol}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="popular-section" id="popular">
          <div className="section-heading">
            <div>
              <span className="eyebrow">LOCAL PROFESSIONALS</span>
              <h2>Services to get you started</h2>
              <p>Explore some of the services available on HelpNear AI.</p>
            </div>
            <button
              className="clear-btn"
              onClick={() => {
                setSearch('')
                setSelectedCategory('All')
              }}
            >
              Clear filters
            </button>
          </div>

          <div className="service-grid">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <article className="service-card" key={service.name}>
                  <div className="service-card-top">
                    <span className="service-tag">{service.category}</span>
                    <span className="rating">★ {service.rating}</span>
                  </div>
                  <div className="service-placeholder">
                    {service.category.slice(0, 2).toUpperCase()}
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-card-bottom">
                    <strong>{service.price}</strong>
                    <button
                      className="view-btn"
                      onClick={() =>
                        alert('Provider booking will be available when we connect the backend.')
                      }
                    >
                      View details →
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <p className="no-results">
                No matching services in this sample. Try another category or search.
              </p>
            )}
          </div>
          {location && (
            <p className="location-note">
              Location entered: {location}. Location-based provider results will
              be connected when we build the backend.
            </p>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <span className="eyebrow">SIMPLE FROM START TO FINISH</span>
          <h2>How HelpNear works</h2>
          <div className="steps-grid">
            <div className="step">
              <span>01</span>
              <h3>Find a service</h3>
              <p>Search for the help you need in your area.</p>
            </div>
            <div className="step">
              <span>02</span>
              <h3>Choose a provider</h3>
              <p>Explore service details and find a suitable professional.</p>
            </div>
            <div className="step">
              <span>03</span>
              <h3>Send a request</h3>
              <p>Request a service and track its booking status.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark">H</span>
          <span>HelpNear<span className="brand-ai"> AI</span></span>
        </a>
        <p>Making local help easier to find.</p>
        <span>© 2026 HelpNear AI</span>
      </footer>
    </div>
  )
}

export default App
