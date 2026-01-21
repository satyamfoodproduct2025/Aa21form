import { Link } from 'react-router-dom'
import '../styles/Policy.css'

function ShippingPolicy() {
  return (
    <div className="policy-page">
      <nav className="policy-nav">
        <Link to="/" className="back-link">
          <i className="fa fa-arrow-left"></i> Back to Home
        </Link>
        <span className="policy-brand">Drishti Digital Library</span>
      </nav>

      <div className="policy-container">
        <h1>Shipping and Delivery Policy</h1>
        <p className="last-updated">Last updated: January 2026</p>

        <section>
          <h2>1. Nature of Services</h2>
          <p>
            Drishti Digital Library provides on-premises self-study center services. As our services are location-based and do not involve physical product delivery, this policy outlines the service activation and access procedures.
          </p>
        </section>

        <section>
          <h2>2. Service Activation</h2>
          <h3>2.1 Instant Activation</h3>
          <p>
            Upon successful payment and registration:
          </p>
          <ul>
            <li>Your membership will be activated within 1-2 hours</li>
            <li>You will receive a confirmation SMS and email</li>
            <li>You can start using the library from the same day</li>
          </ul>

          <h3>2.2 Membership Card Delivery</h3>
          <p>
            Physical membership cards (if applicable):
          </p>
          <ul>
            <li>Will be provided during your first visit to the library</li>
            <li>Digital membership ID will be shared via email/WhatsApp immediately</li>
            <li>The digital ID can be used for entry until the physical card is issued</li>
          </ul>
        </section>

        <section>
          <h2>3. Access to Facilities</h2>
          <p>
            After registration, you will have access to:
          </p>
          <ul>
            <li>Assigned study seat as per your selected shift</li>
            <li>Air-conditioned study environment</li>
            <li>High-speed WiFi connectivity</li>
            <li>Locker facility (if included in your plan)</li>
            <li>Reading materials and newspapers</li>
          </ul>
        </section>

        <section>
          <h2>4. Digital Services Delivery</h2>
          <p>
            The following digital services are delivered electronically:
          </p>
          <ul>
            <li><strong>Membership Confirmation:</strong> Via email within 1 hour of payment</li>
            <li><strong>Payment Receipt:</strong> Via email immediately after payment</li>
            <li><strong>WiFi Credentials:</strong> Provided at the library reception</li>
            <li><strong>Important Updates:</strong> Via WhatsApp and email</li>
          </ul>
        </section>

        <section>
          <h2>5. Service Commencement</h2>
          <h3>5.1 Start Date</h3>
          <p>
            Your membership period starts from:
          </p>
          <ul>
            <li>The date of payment, OR</li>
            <li>A future date of your choice (if specified during registration)</li>
          </ul>
          <p>
            Please communicate your preferred start date at the time of registration.
          </p>

          <h3>5.2 First Visit</h3>
          <p>
            During your first visit, please:
          </p>
          <ol>
            <li>Carry a valid government ID for verification</li>
            <li>Show payment confirmation (SMS/Email/Screenshot)</li>
            <li>Complete any pending documentation</li>
            <li>Collect your membership card and locker key (if applicable)</li>
          </ol>
        </section>

        <section>
          <h2>6. Service Hours</h2>
          <p>Our library operates during the following hours:</p>
          <ul>
            <li><strong>Morning Shift:</strong> 6:00 AM - 10:00 AM</li>
            <li><strong>Noon Shift:</strong> 10:00 AM - 2:00 PM</li>
            <li><strong>Evening Shift:</strong> 2:00 PM - 6:00 PM</li>
            <li><strong>Night Shift:</strong> 6:00 PM - 10:00 PM</li>
            <li><strong>Full Day:</strong> 6:00 AM - 10:00 PM</li>
          </ul>
          <p>
            <strong>Note:</strong> Operating hours may vary on public holidays. Members will be notified in advance of any changes.
          </p>
        </section>

        <section>
          <h2>7. Service Interruptions</h2>
          <p>
            In case of any service interruptions due to:
          </p>
          <ul>
            <li>Maintenance work</li>
            <li>Power outages beyond backup capacity</li>
            <li>Natural disasters or emergencies</li>
            <li>Government-mandated closures</li>
          </ul>
          <p>
            Members will be notified via SMS/WhatsApp, and appropriate compensation (extension of membership) will be provided.
          </p>
        </section>

        <section>
          <h2>8. Location</h2>
          <p>Our library is located at:</p>
          <p>
            <strong>Drishti Digital Library</strong><br />
            Main Road, Your City<br />
            State - 800001
          </p>
          <p>
            Directions are available on Google Maps. Please contact us if you need assistance finding the location.
          </p>
        </section>

        <section>
          <h2>9. Contact Us</h2>
          <p>For any queries regarding service delivery:</p>
          <ul>
            <li>Email: info@drishtilibrary.com</li>
            <li>Phone: +91 8252487551</li>
            <li>WhatsApp: +91 8252487551</li>
          </ul>
        </section>
      </div>

      <footer className="policy-footer">
        <p>© 2026 Drishti Digital Library. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default ShippingPolicy
