/**
 * ROY CAR CARE - Service Booking Backend Server
 * Handles email notifications for new bookings
 */

require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');
const emailTemplates = require('./email-templates');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Email Transporter Configuration
// Configure with your email service provider
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    }
});

// Alternative SMTP configuration examples
/*
const transporter = nodemailer.createTransport({
    host: 'smtp.your-email-provider.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
*/

// Alternative: Using SendGrid
/*
const transporter = nodemailer.createTransport({
    host: 'smtp.sendgrid.net',
    port: 587,
    auth: {
        user: 'apikey',
        pass: process.env.SENDGRID_API_KEY
    }
});
*/

// Alternative: Using Mailgun
/*
const transporter = nodemailer.createTransport({
    host: 'smtp.mailgun.org',
    port: 587,
    auth: {
        user: process.env.MAILGUN_SMTP_USER,
        pass: process.env.MAILGUN_SMTP_PASS
    }
});
*/

/**
 * Validate booking form data
 */
function validateBookingData(data) {
    const errors = [];

    if (!data.name || data.name.trim().length < 2) {
        errors.push('Valid customer name is required');
    }

    if (!data.phone || !/^[0-9]{10}$/.test(data.phone.replace(/\D/g, ''))) {
        errors.push('Valid 10-digit phone number is required');
    }

    if (!data.vehicleType) {
        errors.push('Vehicle type must be selected');
    }

    if (!data.brand || data.brand.trim().length < 2) {
        errors.push('Vehicle brand is required');
    }

    if (!data.serviceType) {
        errors.push('Service type must be selected');
    }

    if (!data.date) {
        errors.push('Preferred date is required');
    } else {
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            errors.push('Preferred date must be in the future');
        }
    }

    // Validate email if provided
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Invalid email address format');
    }

    return errors;
}

/**
 * Send service booking notification email
 */
async function sendBookingNotification(bookingData) {
    const { subject, html } = emailTemplates.serviceBookingNotification(bookingData);

    const mailOptions = {
        from: {
            name: 'ROY CAR CARE Website',
            address: process.env.EMAIL_USER || 'your-email@gmail.com'
        },
        to: 'thinksroy@gmail.com',
        subject: subject,
        html: html
    };

    return await transporter.sendMail(mailOptions);
}

/**
 * Send customer confirmation email
 */
async function sendCustomerConfirmation(bookingData) {
    if (!bookingData.email) {
        return { skipped: true, message: 'No email address provided' };
    }

    const { subject, html } = emailTemplates.customerConfirmation(bookingData);

    const mailOptions = {
        from: {
            name: 'ROY CAR CARE',
            address: process.env.EMAIL_USER || 'your-email@gmail.com'
        },
        to: bookingData.email,
        subject: subject,
        html: html
    };

    return await transporter.sendMail(mailOptions);
}

// API Routes

/**
 * POST /api/book-service
 * Handle new service booking submissions
 */
app.post('/api/book-service', async (req, res) => {
    console.log('📧 Received booking request:', new Date().toISOString());
    console.log('Booking Data:', req.body);

    try {
        // Validate the booking data
        const validationErrors = validateBookingData(req.body);
        if (validationErrors.length > 0) {
            console.log('Validation failed:', validationErrors);
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        // Normalize field names (handle both naming conventions)
        const bookingData = {
            name: req.body.name,
            phone: req.body.phone,
            email: req.body.email || '',
            vehicleType: req.body['vehicle-type'] || req.body.vehicleType,
            brand: req.body.brand,
            model: req.body.model || '',
            serviceType: req.body['service-type'] || req.body.serviceType,
            date: req.body.date,
            message: req.body.message || ''
        };

        console.log('Normalized booking data:', bookingData);

        // Send notification email to shop owner
        console.log('📧 Sending notification email to thinksroy@gmail.com...');
        const notificationResult = await sendBookingNotification(bookingData);
        console.log('✓ Notification email sent:', notificationResult.messageId);

        // Send confirmation email to customer (if email provided)
        let confirmationResult = null;
        if (bookingData.email) {
            console.log('📧 Sending confirmation email to customer...');
            confirmationResult = await sendCustomerConfirmation(bookingData);
            console.log('✓ Confirmation email sent:', confirmationResult.messageId);
        } else {
            console.log('ℹ️ No customer email provided, skipping confirmation email');
        }

        // Success response
        console.log('✅ Booking processed successfully!');
        return res.status(200).json({
            success: true,
            message: 'Service booking submitted successfully! We will contact you shortly.',
            bookingId: `RCC-${Date.now()}`,
            details: {
                notificationSent: true,
                confirmationSent: bookingData.email ? true : false,
                recipient: 'thinksroy@gmail.com'
            }
        });

    } catch (error) {
        console.error('❌ Error processing booking:', error);
        
        // Handle specific email errors
        if (error.code === 'EAUTH') {
            console.error('Email authentication failed. Please check SMTP credentials.');
            return res.status(500).json({
                success: false,
                message: 'Failed to send email. Please configure email settings.',
                error: 'Email authentication failed'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Failed to process booking. Please try again later.',
            error: error.message
        });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'ROY CAR CARE Booking Service'
    });
});

/**
 * POST /api/test-email
 * Test email configuration (use for setup only)
 */
app.post('/api/test-email', async (req, res) => {
    try {
        const testEmail = {
            name: 'Test Customer',
            phone: '9876543210',
            email: 'test@example.com',
            vehicleType: 'car',
            brand: 'Test Brand',
            model: 'Test Model',
            serviceType: 'general',
            date: new Date().toISOString().split('T')[0],
            message: 'This is a test email to verify configuration.'
        };

        await sendBookingNotification(testEmail);

        return res.json({
            success: true,
            message: 'Test email sent successfully!'
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to send test email',
            error: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚗 ROY CAR CARE - Booking Server                        ║
║   ───────────────────────────────────────────             ║
║                                                           ║
║   Server running on: http://localhost:${PORT}               ║
║                                                           ║
║   Endpoints:                                              ║
║   • POST /api/book-service  - Submit new booking          ║
║   • GET  /api/health       - Health check                ║
║   • POST /api/test-email   - Test email config           ║
║                                                           ║
║   📧 Booking notifications sent to: thinksroy@gmail.com    ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
    
    console.log('\n📝 Setup Instructions:');
    console.log('─────────────────────');
    console.log('1. Create a .env file with your email credentials:');
    console.log('   EMAIL_USER=your-email@gmail.com');
    console.log('   EMAIL_PASS=your-app-password');
    console.log('');
    console.log('2. For Gmail:');
    console.log('   • Enable 2-Factor Authentication');
    console.log('   • Generate an App Password');
    console.log('   • Use the App Password as EMAIL_PASS');
    console.log('');
    console.log('3. Install dependencies:');
    console.log('   npm install');
    console.log('');
    console.log('4. Start the server:');
    console.log('   npm start');
    console.log('');
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

module.exports = app;

