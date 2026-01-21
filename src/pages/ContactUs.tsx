import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Policy.css'

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 1000)
  }

  return (
    <div className="policy-page contact-page">
      <nav className="policy-nav">
        <Link to="/" className="back-link">
          <i className="fa fa-arrow-left"></i> Back to Home
        </Link>
        <span className="policy-brand">Drishti Digital Library</span>
      </nav>

      <div className="policy-container contact-container">
        <h1>Contact Us</h1>
        <p className="contact-intro">
          Have questions or need assistance? We're here to help! Reach out to us through any of the following methods.
        </p>

        <div className="contact-grid">
          <div className="contact-info-section">
            <h2>Get in Touch</h2>
            
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fa fa-location-dot"></i>
              </div>
              <div className="contact-details">
                <h3>Our Location</h3>
                <p>Main Road, Your City<br />State - 800001, India</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <i className="fa fa-phone"></i>
              </div>
              <div className="contact-details">
                <h3>Phone Number</h3>
                <p><a href="tel:+918252487551">+91 8252487551</a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon whatsapp">
                <i className="fab fa-whatsapp"></i>
              </div>
              <div className="contact-details">
                <h3>WhatsApp</h3>
                <p><a href="https://wa.me/918252487551" target="_blank" rel="noopener noreferrer">+91 8252487551</a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon email">
                <i className="fa fa-envelope"></i>
              </div>
              <div className="contact-details">
                <h3>Email Address</h3>
                <p><a href="mailto:info@drishtilibrary.com">info@drishtilibrary.com</a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <i className="fa fa-clock"></i>
              </div>
              <div className="contact-details">
                <h3>Business Hours</h3>
                <p>Monday - Sunday<br />6:00 AM - 10:00 PM</p>
              </div>
            </div>

            <div className="social-contact">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="https://wa.me/918252487551" target="_blank" rel="noopener noreferrer" className="social-btn whatsapp">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-btn instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-btn facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-btn youtube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="membership">Membership Inquiry</option>
                  <option value="pricing">Pricing Information</option>
                  <option value="facilities">Facilities Query</option>
                  <option value="feedback">Feedback</option>
                  <option value="complaint">Complaint</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Message *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <><i className="fa fa-spinner fa-spin"></i> Sending...</>
                ) : status === 'success' ? (
                  <><i className="fa fa-check"></i> Message Sent!</>
                ) : (
                  <><i className="fa fa-paper-plane"></i> Send Message</>
                )}
              </button>

              {status === 'success' && (
                <div className="success-message">
                  <i className="fa fa-check-circle"></i>
                  Thank you for contacting us! We will get back to you within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <footer className="policy-footer">
        <p>© 2026 Drishti Digital Library. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default ContactUs
