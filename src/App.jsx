
import './App.css';
import BookingForm from './components/BookingForm';
import AdminPage from './components/AdminPage';
function App() {
  const isAdminPage = new URLSearchParams(window.location.search).get('admin');

if (isAdminPage === 'true') {
  return <AdminPage />;
}
  return (
    <div className="website">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-name">MOGHALS</span>
          <span className="brand-subtitle">REST HOMES</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#rooms">Our Suites</a>
          <a href="#facilities">Facilities</a>
          <a href="#location">Location</a>
        </nav>

        <a href="#booking" className="nav-book">Enquire Now</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">A COMFORTABLE STAY IN MARKAPUR</p>
            <h1>A warm welcome<br />awaits you.</h1>
            <p className="hero-description">
              Discover a peaceful and comfortable stay at
              Moghals Rest Homes. Thoughtfully arranged suites
              for a relaxing experience.
            </p>
            <a href="#rooms" className="primary-button">
              Explore Our Suites
            </a>
            <p className="hero-location">
              Near CMR Shopping Mall · Markapur, Andhra Pradesh
            </p>
          </div>

          <div className="hero-image">
  <img
    src="/images/room.jpg"
    alt="Bedroom at Moghals Rest Homes"
  />
</div>
        </section>

        <section className="intro">
          <p className="eyebrow">WELCOME TO MOGHALS REST HOMES</p>
          <h2>Simple comforts.<br />A stay that feels welcoming.</h2>
          <p>
            Whether you're visiting Markapur for work or
            leisure, enjoy a comfortable space to rest and
            unwind.
          </p>
        </section>

        <section className="rooms-section" id="rooms">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR SPACE TO RELAX</p>
              <h2>Our Suites</h2>
            </div>
            <p>Two comfortable suites, thoughtfully prepared for your stay.</p>
          </div>

          <div className="room-grid">
            {[1, 2].map((room) => (
              <article className="room-card" key={room}>
                <div className="room-placeholder">
  <img
    src="/images/tv-area.jpg"
    alt="Television and cabinet at Moghals Rest Homes"
  />
</div>
                <div className="room-details">
                  <p className="eyebrow">MOGHALS REST HOMES</p>
                  <h3>Suite {room}</h3>
                  <p>
                    A comfortable private suite with the
                    essentials for a pleasant stay.
                  </p>
                  <a href="#booking">Enquire about this suite →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="facilities-section" id="facilities">
          <p className="eyebrow">THOUGHTFUL ESSENTIALS</p>
          <h2>Comfort in every detail</h2>

          <div className="facility-grid">
            <div>Air Conditioning</div>
            <div>Attached Bathroom</div>
            <div>Television</div>
            <div>Wi-Fi</div>
            <div>Hot Water</div>
          </div>
        </section>

       <section className="location-section" id="location">
  <div>
    <p className="eyebrow">FIND YOUR WAY HERE</p>
    <h2>Stay close to what matters.</h2>
    <p>
      Near CMR Shopping Mall,<br />
      Markapur, Andhra Pradesh.
    </p>
  </div>

  <div className="location-map">
    <div className="location-placeholder">
      <iframe
        title="Moghals Rest Homes Location"
        src="https://www.google.com/maps?q=15.7434471,79.2725305&z=17&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

    <a
      href="https://www.google.com/maps/dir/?api=1&destination=15.7434471,79.2725305"
      target="_blank"
      rel="noopener noreferrer"
      className="directions-link"
    >
      Get Directions →
    </a>
  </div>
</section>

       <section className="booking-section" id="booking">
  <p className="eyebrow">PLAN YOUR STAY</p>

  <h2>We'd be happy to hear from you.</h2>

  <p>
    Send us your stay enquiry. Our team will contact
    you to discuss the details and confirm availability.
  </p>

  <BookingForm />

  <div className="booking-note">
    Booking enquiries are subject to confirmation.
  </div>
</section>
        
      </main>

      <footer className="footer">
        <div>
          <strong>MOGHALS REST HOMES</strong>
          <p>A warm welcome awaits you.</p>
        </div>
        <p>Markapur, Andhra Pradesh</p>
      </footer>
      
    </div>
  );
}

export default App;
