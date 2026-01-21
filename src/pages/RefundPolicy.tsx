import { Link } from 'react-router-dom'
import '../styles/Policy.css'

function RefundPolicy() {
  return (
    <div className="policy-page">
      <nav className="policy-nav">
        <Link to="/" className="back-link">
          <i className="fa fa-arrow-left"></i> Back to Home
        </Link>
        <span className="policy-brand">Drishti Digital Library</span>
      </nav>

      <div className="policy-container">
        <h1>Refund and Cancellation Policy</h1>
        <p className="last-updated">Last updated: January 2026</p>

        <section>
          <h2>1. Overview</h2>
          <p>
            At Drishti Digital Library, we strive to provide excellent services to all our members. This Refund and Cancellation Policy outlines the terms and conditions for refunds and cancellations of our membership plans.
          </p>
        </section>

        <section>
          <h2>2. Membership Cancellation</h2>
          <h3>2.1 Cancellation by Member</h3>
          <p>
            Members may request cancellation of their membership under the following conditions:
          </p>
          <ul>
            <li><strong>Within 3 days of registration:</strong> Full refund minus payment gateway charges</li>
            <li><strong>Within 7 days of registration:</strong> 75% refund of the membership fee</li>
            <li><strong>Within 15 days of registration:</strong> 50% refund of the membership fee</li>
            <li><strong>After 15 days:</strong> No refund will be provided</li>
          </ul>

          <h3>2.2 Cancellation by Drishti Digital Library</h3>
          <p>
            We reserve the right to cancel memberships in cases of:
          </p>
          <ul>
            <li>Violation of library rules and terms of service</li>
            <li>Misconduct or inappropriate behavior</li>
            <li>Damage to library property</li>
            <li>Non-compliance with payment terms</li>
          </ul>
          <p>
            In case of cancellation by us due to rule violations, no refund will be provided.
          </p>
        </section>

        <section>
          <h2>3. Refund Process</h2>
          <h3>3.1 How to Request a Refund</h3>
          <p>To request a refund, please follow these steps:</p>
          <ol>
            <li>Contact us via phone at +91 8252487551 or email at info@drishtilibrary.com</li>
            <li>Provide your membership details and reason for cancellation</li>
            <li>Submit any required documentation</li>
            <li>Receive confirmation of your refund request</li>
          </ol>

          <h3>3.2 Refund Timeline</h3>
          <p>
            Once your refund request is approved:
          </p>
          <ul>
            <li>Refunds will be processed within 7-10 business days</li>
            <li>The refund will be credited to the original payment method</li>
            <li>Bank processing time may add additional 3-5 business days</li>
          </ul>
        </section>

        <section>
          <h2>4. Non-Refundable Situations</h2>
          <p>Refunds will NOT be provided in the following cases:</p>
          <ul>
            <li>Membership cancellation after 15 days from registration</li>
            <li>Termination due to violation of library rules</li>
            <li>Non-attendance or non-usage of facilities</li>
            <li>Change of mind after the cooling-off period</li>
            <li>Relocation to a different city (partial refund may be considered on case-by-case basis)</li>
          </ul>
        </section>

        <section>
          <h2>5. Shift/Plan Changes</h2>
          <p>
            If you wish to change your shift or upgrade/downgrade your plan:
          </p>
          <ul>
            <li>Shift changes may be accommodated subject to seat availability</li>
            <li>Upgrade requests will require payment of the difference amount</li>
            <li>Downgrade requests will not result in refunds but may be adjusted in the next billing cycle</li>
            <li>All change requests must be made at least 5 days before the next billing cycle</li>
          </ul>
        </section>

        <section>
          <h2>6. Special Circumstances</h2>
          <p>
            We understand that exceptional circumstances may arise. In cases of:
          </p>
          <ul>
            <li><strong>Medical Emergencies:</strong> Partial refund or membership freeze may be considered with valid medical documentation</li>
            <li><strong>Natural Disasters/Force Majeure:</strong> Refund or extension will be provided based on the situation</li>
            <li><strong>Service Unavailability:</strong> If we are unable to provide services for an extended period, pro-rata refunds will be issued</li>
          </ul>
        </section>

        <section>
          <h2>7. Payment Gateway Charges</h2>
          <p>
            Please note that payment gateway charges (approximately 2-3% of the transaction amount) are non-refundable as they are charged by the payment processor (Cashfree) and cannot be recovered.
          </p>
        </section>

        <section>
          <h2>8. Dispute Resolution</h2>
          <p>
            If you have any concerns or disputes regarding refunds:
          </p>
          <ol>
            <li>First, contact our customer support team</li>
            <li>If not resolved, escalate to management via email</li>
            <li>We aim to resolve all disputes within 30 days</li>
          </ol>
        </section>

        <section>
          <h2>9. Contact Information</h2>
          <p>For refund requests or queries, please contact us:</p>
          <ul>
            <li>Email: info@drishtilibrary.com</li>
            <li>Phone: +91 8252487551</li>
            <li>WhatsApp: +91 8252487551</li>
            <li>Address: Main Road, Your City, State - 800001</li>
            <li>Business Hours: 6:00 AM - 10:00 PM (All Days)</li>
          </ul>
        </section>
      </div>

      <footer className="policy-footer">
        <p>© 2026 Drishti Digital Library. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default RefundPolicy
