import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendBookingConfirmation = async (booking) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: booking.email,
      subject: 'Booking Confirmation - AzureRoutes Travel',
      html: `
        <div style="font-family: 'DM Sans', Arial; background-color: #f5f0e8; padding: 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <h1 style="color: #0b1426; margin-bottom: 20px;">Welcome to AzureRoutes Travel</h1>
            <p style="color: #0b1426; font-size: 16px; margin-bottom: 15px;">Dear ${booking.fullName},</p>
            <p style="color: #0b1426; font-size: 16px; line-height: 1.6;">Thank you for your booking inquiry. We have received your request and our team will contact you shortly to confirm and discuss the details of your travel arrangements.</p>
            <div style="background-color: #f9f7f4; padding: 20px; border-left: 4px solid #c9a84c; margin: 20px 0;">
              <p style="color: #0b1426; font-size: 14px; margin: 5px 0;"><strong>Booking Details:</strong></p>
              <p style="color: #0b1426; font-size: 14px; margin: 5px 0;">Service Type: ${booking.serviceType}</p>
              <p style="color: #0b1426; font-size: 14px; margin: 5px 0;">Destination: ${booking.destination}</p>
              <p style="color: #0b1426; font-size: 14px; margin: 5px 0;">Travel Date: ${new Date(booking.travelDate).toLocaleDateString()}</p>
              <p style="color: #0b1426; font-size: 14px; margin: 5px 0;">Number of Travelers: ${booking.travelers}</p>
            </div>
            <p style="color: #0b1426; font-size: 16px; line-height: 1.6;">We will reach out to you via email or phone (+994 50 XXX XXXX) to confirm your booking.</p>
            <p style="color: #0b1426; font-size: 16px; margin-top: 20px;">Best regards,<br><strong>AzureRoutes Travel Team</strong></p>
            <p style="color: #666; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
              AzureRoutes Travel | Baku, Azerbaijan<br>
              All rights reserved © 2026
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Booking confirmation sent to ${booking.email}`);
  } catch (err) {
    console.error('✗ Error sending booking confirmation:', err);
  }
};

export const sendAdminNotification = async (booking) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Booking Inquiry - ${booking.fullName}`,
      html: `
        <div style="font-family: 'DM Sans', Arial;">
          <h2>New Booking Inquiry</h2>
          <p><strong>Name:</strong> ${booking.fullName}</p>
          <p><strong>Email:</strong> ${booking.email}</p>
          <p><strong>Phone:</strong> ${booking.phone}</p>
          <p><strong>Nationality:</strong> ${booking.nationality}</p>
          <p><strong>Service Type:</strong> ${booking.serviceType}</p>
          <p><strong>Destination:</strong> ${booking.destination}</p>
          <p><strong>Travel Date:</strong> ${new Date(booking.travelDate).toLocaleDateString()}</p>
          <p><strong>Travelers:</strong> ${booking.travelers}</p>
          <p><strong>Special Requests:</strong> ${booking.specialRequests || 'None'}</p>
          <p><a href="${process.env.CLIENT_URL}/admin/bookings">View in Admin Dashboard</a></p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Admin notification sent to ${process.env.ADMIN_EMAIL}`);
  } catch (err) {
    console.error('✗ Error sending admin notification:', err);
  }
};

export const sendContactConfirmation = async (contact) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: contact.email,
      subject: 'We Received Your Message - AzureRoutes Travel',
      html: `
        <div style="font-family: 'DM Sans', Arial; background-color: #f5f0e8; padding: 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px;">
            <h1 style="color: #0b1426;">Thank You for Reaching Out</h1>
            <p style="color: #0b1426; font-size: 16px;">Dear ${contact.name},</p>
            <p style="color: #0b1426; font-size: 16px; line-height: 1.6;">We have received your message and will respond to you as soon as possible.</p>
            <p style="color: #0b1426; font-size: 16px; margin-top: 20px;">Best regards,<br><strong>AzureRoutes Travel Team</strong></p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Contact confirmation sent to ${contact.email}`);
  } catch (err) {
    console.error('✗ Error sending contact confirmation:', err);
  }
};
