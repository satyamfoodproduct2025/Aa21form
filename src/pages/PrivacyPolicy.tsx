import { Link } from 'react-router-dom'
import '../styles/Policy.css'

function PrivacyPolicy() {
  return (
    <div className="policy-page">
      <nav className="policy-nav">
        <Link to="/" className="back-link">
          <i className="fa fa-arrow-left"></i> Back to Home
        </Link>
        <span className="policy-brand">Drishti Digital Library</span>
      </nav>

      <div className="policy-container">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last updated: January 2026</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Drishti Digital Library ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <h3>2.1 Personal Information</h3>
          <p>We may collect the following personal information:</p>
          <ul>
            <li>Full name</li>
            <li>Contact number (mobile/phone)</li>
            <li>Email address</li>
            <li>Residential address</li>
            <li>Government ID proof (for verification)</li>
            <li>Payment information (processed securely by Cashfree)</li>
          </ul>

          <h3>2.2 Non-Personal Information</h3>
          <p>We may also collect non-personal information such as:</p>
          <ul>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>IP address</li>
            <li>Pages visited on our website</li>
            <li>Time and date of visits</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the collected information for:</p>
          <ul>
            <li>Processing membership registrations and payments</li>
            <li>Providing and managing our library services</li>
            <li>Communicating with you about your membership</li>
            <li>Sending important notices and updates</li>
            <li>Improving our services and user experience</li>
            <li>Maintaining security and preventing fraud</li>
            <li>Complying with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2>4. Payment Information</h2>
          <p>
            Your payment information is processed securely by our payment partner, Cashfree Payments. We do not store your complete credit/debit card details or UPI credentials on our servers. Cashfree is PCI-DSS compliant and adheres to the highest security standards.
          </p>
        </section>

        <section>
          <h2>5. Information Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
          <ul>
            <li><strong>Service Providers:</strong> With trusted third-party service providers who assist us in operating our business (e.g., payment processors)</li>
            <li><strong>Legal Requirements:</strong> When required by law or to respond to legal proceedings</li>
            <li><strong>Business Protection:</strong> To protect our rights, privacy, safety, or property</li>
            <li><strong>Consent:</strong> With your explicit consent</li>
          </ul>
        </section>

        <section>
          <h2>6. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information, including:
          </p>
          <ul>
            <li>Secure socket layer (SSL) encryption for data transmission</li>
            <li>Secure storage of personal data</li>
            <li>Limited access to personal information by authorized personnel only</li>
            <li>Regular security assessments and updates</li>
          </ul>
        </section>

        <section>
          <h2>7. Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. When your information is no longer needed, we will securely delete or anonymize it.
          </p>
        </section>

        <section>
          <h2>8. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate or incomplete information</li>
            <li>Request deletion of your personal information</li>
            <li>Object to processing of your information</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p>To exercise these rights, please contact us using the details provided below.</p>
        </section>

        <section>
          <h2>9. Cookies</h2>
          <p>
            Our website may use cookies and similar tracking technologies to enhance your browsing experience. You can control cookie preferences through your browser settings.
          </p>
        </section>

        <section>
          <h2>10. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies before providing any personal information.
          </p>
        </section>

        <section>
          <h2>11. Children's Privacy</h2>
          <p>
            Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </p>
        </section>

        <section>
          <h2>12. Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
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

export default PrivacyPolicy
