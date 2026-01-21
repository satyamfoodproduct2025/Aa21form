import { Link } from 'react-router-dom'
import '../styles/Policy.css'

function TermsConditions() {
  return (
    <div className="policy-page">
      <nav className="policy-nav">
        <Link to="/" className="back-link">
          <i className="fa fa-arrow-left"></i> Back to Home
        </Link>
        <span className="policy-brand">Drishti Digital Library</span>
      </nav>

      <div className="policy-container">
        <h1>Terms and Conditions</h1>
        <p className="last-updated">Last updated: January 2026</p>

        <section>
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing and using Drishti Digital Library's services, website, and facilities, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access our services.
          </p>
        </section>

        <section>
          <h2>2. Description of Services</h2>
          <p>
            Drishti Digital Library provides self-study center services including:
          </p>
          <ul>
            <li>Air-conditioned study spaces with comfortable seating</li>
            <li>High-speed WiFi internet connectivity</li>
            <li>24/7 CCTV surveillance for security</li>
            <li>Daily newspapers and reading materials</li>
            <li>Power backup facilities</li>
            <li>Locker facilities for belongings</li>
          </ul>
        </section>

        <section>
          <h2>3. Membership and Registration</h2>
          <p>
            To use our services, you must:
          </p>
          <ul>
            <li>Be at least 16 years of age</li>
            <li>Provide accurate and complete registration information</li>
            <li>Maintain the confidentiality of your membership details</li>
            <li>Notify us immediately of any unauthorized use of your account</li>
          </ul>
        </section>

        <section>
          <h2>4. Payment Terms</h2>
          <p>
            By making a payment for our services:
          </p>
          <ul>
            <li>You agree to pay all applicable fees for the selected membership plan</li>
            <li>Payments are processed securely through Cashfree Payment Gateway</li>
            <li>All fees are quoted in Indian Rupees (INR)</li>
            <li>Membership fees must be paid in advance for the selected period</li>
            <li>We reserve the right to modify prices with prior notice</li>
          </ul>
        </section>

        <section>
          <h2>5. Library Rules and Conduct</h2>
          <p>
            While using our facilities, you agree to:
          </p>
          <ul>
            <li>Maintain silence and discipline in the study area</li>
            <li>Not disturb other members</li>
            <li>Keep your belongings safe and use provided lockers</li>
            <li>Not consume food in the study area (water bottles allowed)</li>
            <li>Not damage any library property</li>
            <li>Follow the timing rules of your selected shift</li>
            <li>Maintain cleanliness and hygiene</li>
            <li>Not engage in any illegal activities on the premises</li>
          </ul>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p>
            All content on our website, including text, graphics, logos, and images, is the property of Drishti Digital Library and protected by applicable intellectual property laws.
          </p>
        </section>

        <section>
          <h2>7. Termination of Membership</h2>
          <p>
            We reserve the right to terminate or suspend your membership without prior notice if:
          </p>
          <ul>
            <li>You violate these Terms and Conditions</li>
            <li>You engage in misconduct or disturb other members</li>
            <li>You damage library property</li>
            <li>You fail to pay membership fees</li>
          </ul>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            Drishti Digital Library shall not be liable for:
          </p>
          <ul>
            <li>Loss or theft of personal belongings</li>
            <li>Any indirect, incidental, or consequential damages</li>
            <li>Service interruptions due to circumstances beyond our control</li>
            <li>Technical issues affecting WiFi or power supply</li>
          </ul>
        </section>

        <section>
          <h2>9. Modifications to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services constitutes acceptance of the modified terms.
          </p>
        </section>

        <section>
          <h2>10. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of courts in the respective state.
          </p>
        </section>

        <section>
          <h2>11. Contact Information</h2>
          <p>
            For any questions regarding these Terms and Conditions, please contact us:
          </p>
          <ul>
            <li>Email: info@drishtilibrary.com</li>
            <li>Phone: +91 8252487551</li>
            <li>Address: Main Road, Your City, State - 800001</li>
          </ul>
        </section>
      </div>

      <footer className="policy-footer">
        <p>© 2026 Drishti Digital Library. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default TermsConditions
