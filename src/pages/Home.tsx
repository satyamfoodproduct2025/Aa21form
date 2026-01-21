import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { SiteSettings, HeroSlide, GalleryImage, SocialLink } from '../types'
import type { SettingsResponse, SlidesResponse, GalleryResponse, SocialLinksResponse } from '../types/api'
import '../styles/Home.css'

// Default data for initial render
const defaultSettings: SiteSettings = {
  site_name: 'DRISHTI DIGITAL LIBRARY',
  site_tagline: 'Self Study Center',
  logo_url: '',
  address: 'Main Road, Your City, State - 800001',
  phone: '+91 8252487551',
  email: 'info@drishtilibrary.com',
  whatsapp: '918252487551',
  map_embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.5!2d85.3!3d23.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDE4JzAwLjAiTiA4NcKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin',
  footer_text: '© 2026 Drishti Digital Library. All Rights Reserved.',
  about_text: 'Drishti Digital Library aapke shahar ki sabse behtareen self-study library hai.'
}

const defaultSlides: HeroSlide[] = [
  { id: 1, image_url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1350&q=80', title: 'शान्त वातावरण, बेहतर पढ़ाई', subtitle: 'Drishti Digital Library में आपका स्वागत है', sort_order: 1, is_active: 1 },
  { id: 2, image_url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1350&q=80', title: 'Focus on Your Success', subtitle: 'आधुनिक सुविधाओं के साथ अपनी मंज़िल को पाएं', sort_order: 2, is_active: 1 },
  { id: 3, image_url: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1350&q=80', title: 'Premium Study Environment', subtitle: '24/7 AC, WiFi और शांत माहौल', sort_order: 3, is_active: 1 }
]

const defaultGallery: GalleryImage[] = [
  { id: 1, image_url: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&w=600&q=80', title: 'Reading Area', sort_order: 1, is_active: 1 },
  { id: 2, image_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80', title: 'Study Desks', sort_order: 2, is_active: 1 },
  { id: 3, image_url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80', title: 'Book Collection', sort_order: 3, is_active: 1 }
]

const defaultSocialLinks: SocialLink[] = [
  { id: 1, platform: 'WhatsApp', url: 'https://wa.me/918252487551', icon_class: 'fab fa-whatsapp', is_active: 1, sort_order: 1 },
  { id: 2, platform: 'Instagram', url: 'https://instagram.com/drishtilibrary', icon_class: 'fab fa-instagram', is_active: 1, sort_order: 2 },
  { id: 3, platform: 'Facebook', url: 'https://facebook.com/drishtilibrary', icon_class: 'fab fa-facebook-f', is_active: 1, sort_order: 3 },
  { id: 4, platform: 'YouTube', url: 'https://youtube.com/@drishtilibrary', icon_class: 'fab fa-youtube', is_active: 1, sort_order: 4 }
]

function Home() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [slides, setSlides] = useState<HeroSlide[]>(defaultSlides)
  const [gallery, setGallery] = useState<GalleryImage[]>(defaultGallery)
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(defaultSocialLinks)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [formData, setFormData] = useState({ name: '', mobile: '', shift: 'Morning (06-10 AM)' })
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    fetchData()
    
    // Auto slide
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [slides.length])

  useEffect(() => {
    // Scroll reveal animation
    const reveal = () => {
      const reveals = document.querySelectorAll('.reveal')
      reveals.forEach(el => {
        const windowHeight = window.innerHeight
        const elementTop = el.getBoundingClientRect().top
        if (elementTop < windowHeight - 100) {
          el.classList.add('active')
        }
      })
    }
    
    window.addEventListener('scroll', reveal)
    reveal()
    
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  const fetchData = async () => {
    try {
      const [settingsRes, slidesRes, galleryRes, socialRes] = await Promise.all([
        fetch('/api/settings'),
        fetch('/api/slides'),
        fetch('/api/gallery'),
        fetch('/api/social-links')
      ])
      
      if (settingsRes.ok) {
        const data: SettingsResponse = await settingsRes.json()
        if (data.data) setSettings(data.data)
      }
      if (slidesRes.ok) {
        const data: SlidesResponse = await slidesRes.json()
        if (data.data?.length) setSlides(data.data)
      }
      if (galleryRes.ok) {
        const data: GalleryResponse = await galleryRes.json()
        if (data.data?.length) setGallery(data.data)
      }
      if (socialRes.ok) {
        const data: SocialLinksResponse = await socialRes.json()
        if (data.data?.length) setSocialLinks(data.data)
      }
    } catch (error) {
      console.log('Using default data')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('loading')
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (res.ok) {
        setFormStatus('success')
        setFormData({ name: '', mobile: '', shift: 'Morning (06-10 AM)' })
        setTimeout(() => setFormStatus('idle'), 3000)
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  const getSocialColor = (platform: string) => {
    const colors: Record<string, string> = {
      'WhatsApp': 'var(--whatsapp)',
      'Instagram': 'var(--instagram)',
      'Facebook': 'var(--facebook)',
      'YouTube': 'var(--youtube)'
    }
    return colors[platform] || 'var(--accent)'
  }

  const shifts = [
    { icon: 'fa-coffee', time: '06-10 AM', label: 'सुबह की ताज़गी', color: '#f59e0b' },
    { icon: 'fa-sun', time: '10-02 PM', label: 'दिन का जोश', color: '#f97316' },
    { icon: 'fa-cloud-sun', time: '02-06 PM', label: 'शाम की एकाग्रता', color: '#0ea5e9' },
    { icon: 'fa-moon', time: '06-10 PM', label: 'रात का सुकून', color: '#8b5cf6' }
  ]

  const facilities = [
    { icon: 'fa-snowflake', title: 'Fully AC', desc: 'पूरी तरह वातानुकूलित' },
    { icon: 'fa-wifi', title: 'High Speed WiFi', desc: 'हाई स्पीड इंटरनेट' },
    { icon: 'fa-video', title: 'CCTV Security', desc: '24/7 सुरक्षा निगरानी' },
    { icon: 'fa-newspaper', title: 'Newspapers', desc: 'दैनिक समाचार पत्र' },
    { icon: 'fa-bolt', title: 'Power Backup', desc: 'निर्बाध बिजली आपूर्ति' },
    { icon: 'fa-chair', title: 'Comfortable Seats', desc: 'आरामदायक बैठक व्यवस्था' }
  ]

  return (
    <div className="home">
      {/* WhatsApp Float Button */}
      <a 
        href={`https://wa.me/${settings.whatsapp}`} 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            {settings.logo_url ? (
              <img src={settings.logo_url} alt={settings.site_name} className="logo-img" />
            ) : (
              <span className="logo-text">
                DRISHTI<span className="accent">LIBRARY</span>
              </span>
            )}
          </div>
          
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#shifts" onClick={() => setMobileMenuOpen(false)}>Shifts</a>
            <a href="#facilities" onClick={() => setMobileMenuOpen(false)}>Facilities</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
          
          <a href={`tel:${settings.phone}`} className="call-btn">
            <i className="fa fa-phone"></i>
            <span>कॉल करें</span>
          </a>
          
          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fa ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      {/* Hero Slider */}
      <section id="home" className="hero-slider">
        {slides.filter(s => s.is_active).map((slide, index) => (
          <div 
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image_url})` }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary">
                  <i className="fa fa-calendar-check"></i> Seat Book करें
                </a>
                <a href={`tel:${settings.phone}`} className="btn-secondary">
                  <i className="fa fa-phone"></i> Call Now
                </a>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {slides.filter(s => s.is_active).map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-strip">
        <div className="about-content">
          <div className="about-item">
            <i className="fa fa-users"></i>
            <div>
              <strong>500+</strong>
              <span>Students</span>
            </div>
          </div>
          <div className="about-item">
            <i className="fa fa-chair"></i>
            <div>
              <strong>100+</strong>
              <span>Seats</span>
            </div>
          </div>
          <div className="about-item">
            <i className="fa fa-clock"></i>
            <div>
              <strong>16hrs</strong>
              <span>Open Daily</span>
            </div>
          </div>
          <div className="about-item">
            <i className="fa fa-star"></i>
            <div>
              <strong>4.9</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shifts Section */}
      <section id="shifts" className="section-padding reveal">
        <div className="section-header">
          <h2>हमारी शिफ्ट्स</h2>
          <p>अपनी सुविधा अनुसार शिफ्ट चुनें और पढ़ाई शुरू करें</p>
        </div>
        <div className="shift-grid">
          {shifts.map((shift, index) => (
            <div key={index} className="shift-card" style={{ '--card-color': shift.color } as React.CSSProperties}>
              <div className="shift-icon">
                <i className={`fa ${shift.icon}`}></i>
              </div>
              <h3>{shift.time}</h3>
              <p>{shift.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="section-padding facilities-section reveal">
        <div className="section-header">
          <h2>प्रीमियम सुविधाएँ</h2>
          <p>आधुनिक सुविधाओं के साथ बेहतर पढ़ाई का अनुभव</p>
        </div>
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">
                <i className={`fa ${facility.icon}`}></i>
              </div>
              <h3>{facility.title}</h3>
              <p>{facility.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding reveal">
        <div className="section-header">
          <h2>लाइब्रेरी की झलक</h2>
          <p>हमारी लाइब्रेरी का माहौल देखें</p>
        </div>
        <div className="gallery-grid">
          {gallery.filter(g => g.is_active).map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.image_url} alt={image.title || 'Gallery'} loading="lazy" />
              <div className="gallery-overlay">
                <span>{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding pricing-section reveal">
        <div className="section-header">
          <h2>हमारी कीमतें</h2>
          <p>किफायती दामों में बेहतरीन सुविधाएं</p>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Single Shift</h3>
              <div className="price">
                <span className="currency">₹</span>
                <span className="amount">500</span>
                <span className="period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li><i className="fa fa-check"></i> 4 Hours Daily</li>
              <li><i className="fa fa-check"></i> AC Room</li>
              <li><i className="fa fa-check"></i> WiFi Access</li>
              <li><i className="fa fa-check"></i> Fixed Seat</li>
            </ul>
            <a href="#contact" className="btn-primary">Select Plan</a>
          </div>
          
          <div className="pricing-card featured">
            <div className="pricing-badge">Most Popular</div>
            <div className="pricing-header">
              <h3>Double Shift</h3>
              <div className="price">
                <span className="currency">₹</span>
                <span className="amount">900</span>
                <span className="period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li><i className="fa fa-check"></i> 8 Hours Daily</li>
              <li><i className="fa fa-check"></i> AC Room</li>
              <li><i className="fa fa-check"></i> WiFi Access</li>
              <li><i className="fa fa-check"></i> Fixed Seat</li>
              <li><i className="fa fa-check"></i> Locker Facility</li>
            </ul>
            <a href="#contact" className="btn-primary">Select Plan</a>
          </div>
          
          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Full Day</h3>
              <div className="price">
                <span className="currency">₹</span>
                <span className="amount">1500</span>
                <span className="period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li><i className="fa fa-check"></i> 16 Hours Daily</li>
              <li><i className="fa fa-check"></i> AC Room</li>
              <li><i className="fa fa-check"></i> WiFi Access</li>
              <li><i className="fa fa-check"></i> Fixed Seat</li>
              <li><i className="fa fa-check"></i> Locker Facility</li>
              <li><i className="fa fa-check"></i> Free Newspapers</li>
            </ul>
            <a href="#contact" className="btn-primary">Select Plan</a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="section-padding contact-section reveal">
        <div className="booking-container">
          <div className="booking-info">
            <h2>आज ही जुड़ें!</h2>
            <p>फॉर्म भरें, हम आपसे संपर्क करके फीस और सीट की जानकारी देंगे।</p>
            <ul className="info-list">
              <li><i className="fa fa-check-circle"></i> Low Price Guarantee</li>
              <li><i className="fa fa-check-circle"></i> Permanent Seat Option</li>
              <li><i className="fa fa-check-circle"></i> Flexible Timings</li>
              <li><i className="fa fa-check-circle"></i> Safe & Secure</li>
            </ul>
            <div className="contact-details">
              <div className="contact-item">
                <i className="fa fa-phone"></i>
                <span>{settings.phone}</span>
              </div>
              <div className="contact-item">
                <i className="fa fa-envelope"></i>
                <span>{settings.email}</span>
              </div>
              <div className="contact-item">
                <i className="fa fa-location-dot"></i>
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
          
          <div className="booking-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>आपका पूरा नाम</label>
                <input 
                  type="text" 
                  placeholder="अपना नाम लिखें"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>मोबाइल नंबर</label>
                <input 
                  type="tel" 
                  placeholder="10 अंकों का मोबाइल नंबर"
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  pattern="[0-9]{10}"
                  required 
                />
              </div>
              <div className="form-group">
                <label>शिफ्ट चुनें</label>
                <select 
                  value={formData.shift}
                  onChange={(e) => setFormData({...formData, shift: e.target.value})}
                >
                  <option>Morning (06-10 AM)</option>
                  <option>Noon (10-02 PM)</option>
                  <option>Evening (02-06 PM)</option>
                  <option>Night (06-10 PM)</option>
                  <option>Full Day Session</option>
                </select>
              </div>
              <button 
                type="submit" 
                className={`btn-submit ${formStatus}`}
                disabled={formStatus === 'loading'}
              >
                {formStatus === 'loading' ? (
                  <><i className="fa fa-spinner fa-spin"></i> Sending...</>
                ) : formStatus === 'success' ? (
                  <><i className="fa fa-check"></i> धन्यवाद!</>
                ) : (
                  <><i className="fa fa-paper-plane"></i> डिटेल्स भेजें</>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section reveal">
        <div className="map-header">
          <h2><i className="fa fa-location-dot"></i> हमारा पता</h2>
          <p>{settings.address}</p>
        </div>
        <div className="map-box">
          <iframe 
            src={settings.map_embed_url}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              {settings.logo_url ? (
                <img src={settings.logo_url} alt={settings.site_name} className="footer-logo" />
              ) : (
                <h3 className="footer-title">{settings.site_name}</h3>
              )}
              <p>{settings.about_text}</p>
            </div>
            
            <div className="footer-links">
              <h4>Quick Links</h4>
              <Link to="/terms-and-conditions">Terms & Conditions</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/refund-policy">Refund Policy</Link>
              <Link to="/shipping-policy">Shipping Policy</Link>
              <Link to="/contact-us">Contact Us</Link>
            </div>
            
            <div className="footer-contact">
              <h4>Contact Info</h4>
              <p><i className="fa fa-location-dot"></i> {settings.address}</p>
              <p><i className="fa fa-phone"></i> {settings.phone}</p>
              <p><i className="fa fa-envelope"></i> {settings.email}</p>
            </div>
          </div>
          
          <div className="social-row">
            {socialLinks.filter(s => s.is_active).map((link) => (
              <a 
                key={link.id}
                href={link.url} 
                className="social-link" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: getSocialColor(link.platform) }}
                aria-label={link.platform}
              >
                <i className={link.icon_class}></i>
              </a>
            ))}
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>{settings.footer_text}</p>
          <p className="admin-link">
            <Link to="/admin">Admin Panel</Link>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home
