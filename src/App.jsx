import React, { useState, useEffect } from 'react'
import { Scissors, Phone, MapPin, Clock, Calendar, MessageCircle, Star, Image as ImageIcon } from 'lucide-react'
import './index.css'

function App() {
  const phoneNumber = "8086405054";
  const whatsappLink = `https://wa.me/91${phoneNumber}`;
  const instagramLink = "https://instagram.com/gksalonpattazhy";

  const [bgIndex, setBgIndex] = useState(0);
  const heroImages = [
    "/shop-img-4.jpg", // Gents section
    "/shop-img-5.jpg", // Kids section
    "/shop-img-1.jpg"  // Hair wash
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { title: "Hair Cutting", price: "₹120", desc: "Precision cut and style." },
    { title: "Beard Grooming", price: "₹80", desc: "Trimming and shaping." },
    { title: "Hair + Beard", price: "₹180", desc: "Complete haircut and beard styling combo." },
    { title: "Head Massage", price: "₹250", desc: "Relaxing head massage." },
    { title: "De-Tan", price: "₹500", desc: "Skin brightening and tan removal." },
    { title: "Clean Up", price: "₹400", desc: "Refreshing face clean up." },
    { title: "Facial", price: "₹600 - ₹2500", desc: "Premium facial treatments." },
    { title: "Head Wash", price: "₹100", desc: "Thorough cleanse and wash." },
    { title: "Hair Straightening", price: "₹1500+", desc: "Professional hair straightening (starting price)." },
    { title: "Hair Smoothing", price: "₹2500", desc: "Silky and smooth hair treatment." },
    { title: "Anti Dandruff", price: "₹1000", desc: "Specialized dandruff removal treatment." },
    { title: "Hair Spa", price: "₹800", desc: "Revitalizing hair spa for healthy hair." },
  ];

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logo.jpg" alt="GK Salon Logo" style={{ height: '40px', width: 'auto' }} />
            <span><span className="text-primary">GENTS</span> & KIDS</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        {heroImages.map((img, index) => (
          <div 
            key={index} 
            className="hero-bg" 
            style={{ 
              backgroundImage: `url(${img})`, 
              opacity: bgIndex === index ? 1 : 0,
              transition: 'opacity 1.5s ease-in-out'
            }}
          ></div>
        ))}
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">GENTS & KIDS <span className="text-primary">HAIR DESIGN STUDIO</span></h1>
            <p className="hero-subtitle">
              A COMPLETE FAMILY SALON <br/>
              Thachakulam, Pattazhy
            </p>
            <div className="hero-actions">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Calendar size={20} /> Book Appointment
              </a>
              <a href="#services" className="btn btn-outline">
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our <span className="text-primary">Services</span></h2>
            <p className="text-muted">High-quality grooming services at affordable prices.</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => {
              const message = encodeURIComponent(`Hi, I would like to inquire about the ${service.title} service.`);
              return (
                <a href={`${whatsappLink}?text=${message}`} target="_blank" rel="noreferrer" key={index} className="service-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                  <div className="service-icon">
                    <Scissors size={32} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="text-muted">{service.desc}</p>
                  <div className="service-price">{service.price}</div>
                </a>
              );
            })}
          </div>

          <div className="special-package">
            <div className="package-content">
              <Star size={32} className="text-primary" style={{ marginBottom: '1rem' }} />
              <h3>Special Marriage Package Available</h3>
              <p className="text-muted">We offer complete grooming packages for your special day. Contact us for price details.</p>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                <MessageCircle size={20} /> Inquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop <span className="text-primary">Gallery</span></h2>
            <p className="text-muted">Take a look inside our studio.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/shop-img-1.jpg" alt="Shop Interior" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-4.jpg" alt="Gents Styling Section" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-5.jpg" alt="Kids Section" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-6.jpg" alt="Kids Haircut" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-7.jpg" alt="Kids Cartoon Wall" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-8.jpg" alt="Gents Salon Area" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-2.jpg" alt="Salon Setup" />
            </div>
            <div className="gallery-item">
              <img src="/shop-img-3.jpg" alt="Hair Wash Station" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get in <span className="text-primary">Touch</span></h2>
            <p className="text-muted">Visit us or reach out to book your next session.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+91 {phoneNumber}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={24} /></div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Thachakulam, Pattazhy, Kerala</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon"><Clock size={24} /></div>
                <div className="contact-details">
                  <h4>Hours</h4>
                  <p>Mon - Sun: 9:00 AM - 9:00 PM</p>
                </div>
              </div>

              <div className="social-buttons">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                  <MessageCircle size={20} /> WhatsApp
                </a>
                <a href={instagramLink} target="_blank" rel="noreferrer" className="btn btn-instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> Instagram
                </a>
              </div>
            </div>
            
            <div className="contact-image" style={{ borderRadius: '8px', overflow: 'hidden', height: '400px', background: 'var(--color-surface)' }}>
               <img src="/shop-img-2.jpg" alt="Salon Interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="text-muted" style={{ marginBottom: '0.5rem' }}>&copy; {new Date().getFullYear()} Gents & Kids Hair Design Studio. All rights reserved.</p>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Designed by <span className="text-primary">Ajo John</span></p>
        </div>
      </footer>
    </div>
  )
}

export default App
