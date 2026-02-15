# 🚗 ROY CAR CARE - Service Booking System

A complete service booking system with email notifications for ROY CAR CARE - Premium Car & Bike Service & Detailing Hub.

## ✨ Features

- **Professional Booking Form** - Easy-to-use form with real-time validation
- **Email Notifications** - Automatic professional HTML emails sent to shop owner
- **Customer Confirmation** - Optional confirmation emails to customers
- **Responsive Design** - Works perfectly on all devices
- **No Form Changes** - Original HTML structure preserved

## 📧 Email Recipients

- **Shop Owner**: thinksroy@gmail.com
- **Subject Line**: `New Service Booking Request – [Customer Name]`

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email

Copy the example env file and add your credentials:

```bash
cp .env.example .env
```

Edit `.env` and add your email credentials:

```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

#### For Gmail:
1. Enable 2-Factor Authentication on your Google Account
2. Go to Security → App Passwords
3. Generate a new app password
4. Use that password in EMAIL_PASS

#### For Other Email Providers:
Update the SMTP settings in `server.js` accordingly.

### 3. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### 4. Test the Booking Form

1. Open `index.html` in a browser (or serve it with a local server)
2. Fill out the booking form
3. Click "Book Service"
4. Check `thinksroy@gmail.com` for the notification email

## 📁 Project Structure

```
RCC 3/
├── index.html              # Main website with booking form
├── script.js               # Frontend JavaScript (updated with API integration)
├── styles.css              # Website styling
├── server.js               # Backend server with email handling
├── email-templates.js      # Professional HTML email templates
├── package.json            # Node.js dependencies
├── .env.example            # Environment variables template
└── README.md              # This file
```

## 🔧 API Endpoints

### POST /api/book-service
Submit a new service booking.

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com",
  "vehicle-type": "car",
  "brand": "Hyundai",
  "model": "i20",
  "service-type": "general",
  "date": "2024-02-15",
  "message": "Regular service needed"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Service booking submitted successfully!",
  "bookingId": "RCC-1707123456789"
}
```

### GET /api/health
Health check endpoint.

### POST /api/test-email
Send a test email to verify configuration.

## 📝 Form Fields

The booking form captures:

| Field | Required | Description |
|-------|----------|-------------|
| Full Name | ✅ | Customer's full name |
| Phone Number | ✅ | 10-digit mobile number |
| Email Address | ❌ | Optional customer email |
| Vehicle Type | ✅ | Car or Bike |
| Vehicle Brand | ✅ | e.g., Hyundai, Honda |
| Vehicle Model | ❌ | e.g., i20, City |
| Service Required | ✅ | Type of service |
| Preferred Date | ✅ | Future date only |
| Additional Details | ❌ | Extra notes |

## 🎨 Email Template Features

The professional HTML email includes:

- **Header** - ROY CAR CARE branding
- **Booking Summary** - All form fields in a structured grid
- **Service Details** - Formatted service type and vehicle info
- **Contact Information** - Shop phone and WhatsApp
- **Professional Styling** - Clean, modern design
- **Mobile Responsive** - Looks great on all devices

## 🔒 Security Notes

- Never commit `.env` files with real credentials
- Use App Passwords for Gmail, not your main password
- Consider using environment variables in production
- The server validates all input before processing

## 🛠️ Troubleshooting

### Email not sending?
1. Check credentials in `.env`
2. Verify app password is correct (for Gmail)
3. Check server console for error messages
4. Test with `/api/test-email` endpoint

### Form not submitting?
1. Ensure server is running (`npm start`)
2. Check browser console for errors
3. Verify all required fields are filled
4. Check CORS settings if accessing from different origin

### Invalid date error?
- Ensure selected date is in the future
- Check browser date/time settings

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Customization

### Change Email Recipient

Edit `server.js` line:
```javascript
to: 'thinksroy@gmail.com',  // Change this email
```

### Modify Email Subject

Edit `email-templates.js`:
```javascript
const subject = `New Service Booking Request – ${name}`;
```

### Add New Form Fields

1. Add field to `index.html` form
2. Update `validateBookingForm()` in `script.js`
3. Add to `validateBookingData()` in `server.js`
4. Update email template in `email-templates.js`

## 📄 License

This project is for ROY CAR CARE service booking system.

---

**Questions or Support?**
- Email: roycarcare17@gmail.com
- Phone: +91 79802 74483
- WhatsApp: +91 79802 74483

