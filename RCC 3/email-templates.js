/**
 * Professional Email Templates for ROY CAR CARE
 * Used for service booking notifications
 */

const emailTemplates = {
    /**
     * Generate HTML email for service booking notification
     * @param {Object} bookingData - Form submission data
     * @returns {Object} - Contains subject and html content
     */
    serviceBookingNotification(bookingData) {
        const {
            name,
            phone,
            email,
            vehicleType,
            brand,
            model,
            serviceType,
            date,
            message
        } = bookingData;

        // Format date for display
        const formattedDate = new Date(date).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Get service type display name
        const serviceTypeDisplay = {
            'general': 'General Service',
            'detailing': 'Premium Detailing',
            'repair': 'Mechanical Repair',
            'ac': 'AC & Cooling',
            'electrical': 'Electrical & Electronics',
            'body': 'Body Shop & Painting',
            'coating': 'Coatings & Protection',
            'wash': 'Washing & Cleaning',
            'other': 'Other Services'
        }[serviceType] || serviceType;

        // Get vehicle type display name
        const vehicleTypeDisplay = {
            'car': 'Car',
            'bike': 'Bike'
        }[vehicleType] || vehicleType;

        const subject = `New Service Booking Request – ${name}`;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Service Booking Notification</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f5f5f5;
            line-height: 1.6;
        }
        .email-container {
            max-width: 700px;
            margin: 0 auto;
            background: #ffffff;
        }
        .email-header {
            background: linear-gradient(135deg, #1a1a2e 0%, #0f4c75 50%, #16213e 100%);
            padding: 40px 30px;
            text-align: center;
        }
        .email-header h1 {
            color: #ffffff;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
            letter-spacing: 2px;
        }
        .email-header p {
            color: rgba(255, 255, 255, 0.8);
            font-size: 14px;
        }
        .email-body {
            padding: 40px 30px;
        }
        .notification-badge {
            display: inline-block;
            background: #e94560;
            color: white;
            padding: 8px 20px;
            border-radius: 50px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 25px;
        }
        .greeting {
            font-size: 18px;
            color: #1a1a2e;
            margin-bottom: 20px;
        }
        .booking-summary {
            background: #f8f9fa;
            border-radius: 12px;
            padding: 25px;
            margin-bottom: 25px;
            border-left: 4px solid #0f4c75;
        }
        .booking-summary h3 {
            color: #1a1a2e;
            font-size: 16px;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid #e9ecef;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        .info-item {
            padding: 12px;
            background: #ffffff;
            border-radius: 8px;
            border: 1px solid #e9ecef;
        }
        .info-item.full-width {
            grid-column: span 2;
        }
        .info-label {
            font-size: 11px;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        .info-value {
            font-size: 15px;
            color: #1a1a2e;
            font-weight: 600;
        }
        .message-section {
            background: #ffffff;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 25px;
            border: 1px solid #e9ecef;
        }
        .message-section h4 {
            font-size: 14px;
            color: #1a1a2e;
            margin-bottom: 10px;
        }
        .message-section p {
            color: #495057;
            font-size: 14px;
            line-height: 1.7;
        }
        .action-section {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            border-radius: 12px;
            padding: 25px;
            text-align: center;
            margin-bottom: 30px;
        }
        .action-section h4 {
            color: #1a1a2e;
            font-size: 16px;
            margin-bottom: 10px;
        }
        .action-section p {
            color: #6c757d;
            font-size: 14px;
            margin-bottom: 15px;
        }
        .contact-info {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
        }
        .contact-item {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #495057;
            font-size: 14px;
        }
        .contact-item i {
            color: #0f4c75;
        }
        .contact-item a {
            color: #0f4c75;
            text-decoration: none;
        }
        .email-footer {
            background: #1a1a2e;
            padding: 30px;
            text-align: center;
        }
        .footer-logo {
            font-size: 24px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 15px;
            letter-spacing: 3px;
        }
        .footer-tagline {
            color: rgba(255, 255, 255, 0.7);
            font-size: 14px;
            margin-bottom: 20px;
        }
        .footer-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.1);
            margin: 20px 0;
        }
        .footer-text {
            color: rgba(255, 255, 255, 0.5);
            font-size: 12px;
            line-height: 1.6;
        }
        .footer-text a {
            color: #6495ed;
            text-decoration: none;
        }
        @media (max-width: 600px) {
            .info-grid {
                grid-template-columns: 1fr;
            }
            .info-item.full-width {
                grid-column: span 1;
            }
            .email-body {
                padding: 25px 20px;
            }
            .contact-info {
                flex-direction: column;
                gap: 15px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Email Header -->
        <div class="email-header">
            <h1>ROY CAR CARE</h1>
            <p>Premium Car & Bike Service & Detailing Hub</p>
        </div>

        <!-- Email Body -->
        <div class="email-body">
            <div style="text-align: center;">
                <span class="notification-badge">📋 New Booking Request</span>
            </div>
            
            <p class="greeting">Hello Team,</p>
            
            <p style="color: #495057; font-size: 14px; margin-bottom: 25px;">
                A new service booking request has been submitted through the website. 
                Please review the details below and take necessary action.
            </p>

            <!-- Booking Summary -->
            <div class="booking-summary">
                <h3>📝 Booking Details</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <div class="info-label">Customer Name</div>
                        <div class="info-value">${name}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Phone Number</div>
                        <div class="info-value">📞 ${phone}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Email Address</div>
                        <div class="info-value">✉️ ${email || 'Not provided'}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Service Type</div>
                        <div class="info-value">🔧 ${serviceTypeDisplay}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Vehicle Type</div>
                        <div class="info-value">🚗 ${vehicleTypeDisplay}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Vehicle Brand</div>
                        <div class="info-value">🏷️ ${brand}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Vehicle Model</div>
                        <div class="info-value">📐 ${model || 'Not specified'}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Preferred Date</div>
                        <div class="info-value">📅 ${formattedDate}</div>
                    </div>
                </div>
            </div>

            <!-- Additional Message -->
            ${message ? `
            <div class="message-section">
                <h4>📝 Additional Notes</h4>
                <p>${message}</p>
            </div>
            ` : ''}

            <!-- Action Section -->
            <div class="action-section">
                <h4>⏰ Required Action</h4>
                <p>Please contact the customer within 24 hours to confirm the booking.</p>
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <a href="tel:+917980274483">+91 79802 74483</a>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <a href="tel:+916291720848">+91 62917 20848</a>
                    </div>
                    <div class="contact-item">
                        <i class="fab fa-whatsapp"></i>
                        <a href="https://wa.me/917980274483" target="_blank">WhatsApp</a>
                    </div>
                </div>
            </div>
        </div>

        <!-- Email Footer -->
        <div class="email-footer">
            <div class="footer-logo">ROY CAR CARE</div>
            <p class="footer-tagline">Where Your Ride Gets The Best Attention</p>
            <div class="footer-divider"></div>
            <div class="footer-text">
                <p>📍 Jagatpur Main Rd, P.O.–Gouranganagar, P.S.–Baguiati, Kolkata, West Bengal— 700162</p>
                <p style="margin-top: 10px;">
                    This is an automated notification from your website booking system.<br>
                    Please do not reply directly to this email.
                </p>
                <p style="margin-top: 15px;">
                    © ${new Date().getFullYear()} ROY CAR CARE. All rights reserved.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        return { subject, html };
    },

    /**
     * Generate confirmation email for customer
     * @param {Object} bookingData - Form submission data
     * @returns {Object} - Contains subject and html content
     */
    customerConfirmation(bookingData) {
        const { name, serviceType, date } = bookingData;

        const formattedDate = new Date(date).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const subject = `Booking Confirmed – ROY CAR Care Service`;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f5f5f5;
            line-height: 1.6;
        }
        .email-container {
            max-width: 700px;
            margin: 0 auto;
            background: #ffffff;
        }
        .email-header {
            background: linear-gradient(135deg, #1a1a2e 0%, #0f4c75 50%, #16213e 100%);
            padding: 40px 30px;
            text-align: center;
        }
        .email-header h1 {
            color: #ffffff;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
            letter-spacing: 2px;
        }
        .email-header p {
            color: rgba(255, 255, 255, 0.8);
            font-size: 14px;
        }
        .email-body {
            padding: 40px 30px;
        }
        .confirmation-badge {
            display: inline-block;
            background: #28a745;
            color: white;
            padding: 10px 25px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 25px;
        }
        .greeting {
            font-size: 22px;
            color: #1a1a2e;
            margin-bottom: 10px;
        }
        .intro-text {
            color: #495057;
            font-size: 15px;
            margin-bottom: 30px;
        }
        .booking-card {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            border-radius: 16px;
            padding: 30px;
            margin-bottom: 30px;
            border: 2px solid #0f4c75;
        }
        .booking-card h3 {
            color: #1a1a2e;
            font-size: 18px;
            margin-bottom: 20px;
            text-align: center;
        }
        .booking-details {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        .detail-item {
            text-align: center;
            padding: 15px;
            background: #ffffff;
            border-radius: 10px;
        }
        .detail-icon {
            font-size: 24px;
            margin-bottom: 8px;
        }
        .detail-label {
            font-size: 12px;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .detail-value {
            font-size: 16px;
            color: #1a1a2e;
            font-weight: 600;
            margin-top: 5px;
        }
        .next-steps {
            background: #f8f9fa;
            border-radius: 12px;
            padding: 25px;
            margin-bottom: 30px;
        }
        .next-steps h4 {
            color: #1a1a2e;
            font-size: 16px;
            margin-bottom: 15px;
        }
        .step-list {
            list-style: none;
        }
        .step-list li {
            padding: 10px 0;
            border-bottom: 1px solid #e9ecef;
            color: #495057;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .step-list li:last-child {
            border-bottom: none;
        }
        .step-list li i {
            color: #0f4c75;
        }
        .cta-section {
            text-align: center;
            padding: 20px;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #0f4c75 0%, #1a1a2e 100%);
            color: white;
            padding: 15px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
            transition: all 0.3s ease;
        }
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(15, 76, 117, 0.3);
        }
        .email-footer {
            background: #1a1a2e;
            padding: 30px;
            text-align: center;
        }
        .footer-logo {
            font-size: 24px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 15px;
            letter-spacing: 3px;
        }
        .footer-tagline {
            color: rgba(255, 255, 255, 0.7);
            font-size: 14px;
            margin-bottom: 20px;
        }
        .footer-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.1);
            margin: 20px 0;
        }
        .footer-text {
            color: rgba(255, 255, 255, 0.5);
            font-size: 12px;
            line-height: 1.6;
        }
        @media (max-width: 600px) {
            .booking-details {
                grid-template-columns: 1fr;
            }
            .email-body {
                padding: 25px 20px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Email Header -->
        <div class="email-header">
            <h1>ROY CAR CARE</h1>
            <p>Premium Car & Bike Service & Detailing Hub</p>
        </div>

        <!-- Email Body -->
        <div class="email-body">
            <div style="text-align: center;">
                <span class="confirmation-badge">✓ Booking Received</span>
            </div>
            
            <p class="greeting">Dear ${name},</p>
            
            <p class="intro-text">
                Thank you for choosing <strong>ROY CAR CARE</strong> for your vehicle service needs. 
                We have received your booking request and our team will contact you shortly to confirm the appointment.
            </p>

            <!-- Booking Details -->
            <div class="booking-card">
                <h3>📅 Your Booking Details</h3>
                <div class="booking-details">
                    <div class="detail-item">
                        <div class="detail-icon">📅</div>
                        <div class="detail-label">Preferred Date</div>
                        <div class="detail-value">${formattedDate}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-icon">🔧</div>
                        <div class="detail-label">Service Type</div>
                        <div class="detail-value">${serviceType}</div>
                    </div>
                </div>
            </div>

            <!-- Next Steps -->
            <div class="next-steps">
                <h4>📋 What Happens Next?</h4>
                <ul class="step-list">
                    <li><i class="fas fa-check-circle"></i> Our team will call you within 24 hours to confirm your appointment</li>
                    <li><i class="fas fa-check-circle"></i> We'll send you a reminder SMS/WhatsApp before your scheduled date</li>
                    <li><i class="fas fa-check-circle"></i> Our certified technicians will provide premium service for your vehicle</li>
                    <li><i class="fas fa-check-circle"></i> You'll receive updates throughout the service process</li>
                </ul>
            </div>

            <!-- CTA Button -->
            <div class="cta-section">
                <a href="tel:+917980274483" class="cta-button">
                    📞 Call Us Now
                </a>
            </div>
        </div>

        <!-- Email Footer -->
        <div class="email-footer">
            <div class="footer-logo">ROY CAR CARE</div>
            <p class="footer-tagline">Where Your Ride Gets The Best Attention</p>
            <div class="footer-divider"></div>
            <div class="footer-text">
                <p>📍 Jagatpur Main Rd, P.O.–Gouranganagar, P.S.–Baguiati, Kolkata, West Bengal— 700162</p>
                <p style="margin-top: 10px;">
                    Questions? Contact us at <a href="tel:+917980274483" style="color: #6495ed;">+91 79802 74483</a>
                </p>
                <p style="margin-top: 15px;">
                    © ${new Date().getFullYear()} ROY CAR CARE. All rights reserved.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        return { subject, html };
    }
};

module.exports = emailTemplates;

