import nodemailer from 'nodemailer';

// Create transporter based on environment
const createTransporter = () => {
  if (process.env.NODE_ENV === 'development') {
    // For development, you can use Ethereal Email (fake SMTP service)
    return nodemailer.createTransporter({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: process.env.ETHEREAL_USER || 'user@example.com',
        pass: process.env.ETHEREAL_PASS || 'ethereal.pass'
      }
    });
  }

  // For production, use your preferred email service
  // Example for Gmail:
  if (process.env.EMAIL_SERVICE === 'gmail') {
    return nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS // Use App Password, not regular password
      }
    });
  }

  // Example for SendGrid:
  if (process.env.EMAIL_SERVICE === 'sendgrid') {
    return nodemailer.createTransporter({
      host: 'smtp.sendgrid.net',
      port: 587,
      auth: {
        user: 'apikey',
        pass: process.env.SENDGRID_API_KEY
      }
    });
  }

  // Example for Mailgun:
  if (process.env.EMAIL_SERVICE === 'mailgun') {
    return nodemailer.createTransporter({
      host: 'smtp.mailgun.org',
      port: 587,
      auth: {
        user: process.env.MAILGUN_SMTP_USER,
        pass: process.env.MAILGUN_SMTP_PASS
      }
    });
  }

  // Default SMTP configuration
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'localhost',
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

// Email templates
const getEmailTemplate = (type, data) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  const templates = {
    verification: {
      subject: 'Verify Your Email - INVENTORY',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #1e293b 100%); color: white; text-align: center; padding: 30px; border-radius: 10px 10px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #1e293b 100%); color: white; text-decoration: none; padding: 15px 30px; border-radius: 8px; margin: 20px 0; font-weight: bold; }
            .button:hover { opacity: 0.9; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
            .logo { font-size: 2.5rem; font-weight: bold; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">INVENTORY</div>
              <h1>Verify Your Email Address</h1>
            </div>
            <div class="content">
              <p>Hi ${data.firstName},</p>
              <p>Welcome to INVENTORY! Please verify your email address by clicking the button below:</p>
              <div style="text-align: center;">
                <a href="${baseUrl}/email-verification?token=${data.token}" class="button">
                  Verify Email Address
                </a>
              </div>
              <p>Or copy and paste this link in your browser:</p>
              <p style="background: #e2e8f0; padding: 10px; border-radius: 5px; word-break: break-all; font-family: monospace;">
                ${baseUrl}/email-verification?token=${data.token}
              </p>
              <p><strong>This verification link will expire in 24 hours.</strong></p>
              <p>If you didn't create an account with us, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>&copy; 2024 INVENTORY. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Hi ${data.firstName},

Welcome to INVENTORY! Please verify your email address by clicking the following link:

${baseUrl}/email-verification?token=${data.token}

This verification link will expire in 24 hours.

If you didn't create an account with us, please ignore this email.

© 2024 INVENTORY. All rights reserved.
      `
    },
    
    resetPassword: {
      subject: 'Reset Your Password - INVENTORY',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #1e293b 100%); color: white; text-align: center; padding: 30px; border-radius: 10px 10px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #1e293b 100%); color: white; text-decoration: none; padding: 15px 30px; border-radius: 8px; margin: 20px 0; font-weight: bold; }
            .button:hover { opacity: 0.9; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
            .logo { font-size: 2.5rem; font-weight: bold; margin-bottom: 10px; }
            .warning { background: #fef3cd; border: 1px solid #facc15; padding: 15px; border-radius: 8px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">INVENTORY</div>
              <h1>Reset Your Password</h1>
            </div>
            <div class="content">
              <p>Hi ${data.firstName},</p>
              <p>You requested to reset your password for your INVENTORY account. Click the button below to create a new password:</p>
              <div style="text-align: center;">
                <a href="${baseUrl}/reset-password?token=${data.token}" class="button">
                  Reset Password
                </a>
              </div>
              <p>Or copy and paste this link in your browser:</p>
              <p style="background: #e2e8f0; padding: 10px; border-radius: 5px; word-break: break-all; font-family: monospace;">
                ${baseUrl}/reset-password?token=${data.token}
              </p>
              <div class="warning">
                <p><strong>⚠️ Important:</strong></p>
                <ul>
                  <li>This password reset link will expire in 1 hour.</li>
                  <li>If you didn't request this password reset, please ignore this email and your password will remain unchanged.</li>
                  <li>For security reasons, please don't share this link with anyone.</li>
                </ul>
              </div>
            </div>
            <div class="footer">
              <p>&copy; 2024 INVENTORY. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Hi ${data.firstName},

You requested to reset your password for your INVENTORY account. Click the following link to create a new password:

${baseUrl}/reset-password?token=${data.token}

This password reset link will expire in 1 hour.

If you didn't request this password reset, please ignore this email and your password will remain unchanged.

© 2024 INVENTORY. All rights reserved.
      `
    }
  };

  return templates[type];
};

// Send verification email
export async function sendVerificationEmail(email, token, firstName) {
  try {
    const transporter = createTransporter();
    const template = getEmailTemplate('verification', { token, firstName });

    const mailOptions = {
      from: `"INVENTORY" <${process.env.EMAIL_FROM || 'noreply@example.com'}>`,
      to: email,
      subject: template.subject,
      html: template.html,
      text: template.text
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Verification email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
}

// Send password reset email
export async function sendPasswordResetEmail(email, token, firstName) {
  try {
    const transporter = createTransporter();
    const template = getEmailTemplate('resetPassword', { token, firstName });

    const mailOptions = {
      from: `"INVENTORY" <${process.env.EMAIL_FROM || 'noreply@example.com'}>`,
      to: email,
      subject: template.subject,
      html: template.html,
      text: template.text
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Password reset email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
}

// Send welcome email (optional)
export async function sendWelcomeEmail(email, firstName) {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"INVENTORY Team" <${process.env.EMAIL_FROM || 'noreply@example.com'}>`,
      to: email,
      subject: 'Welcome to INVENTORY - Getting Started',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Welcome to INVENTORY</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #1e293b 100%); color: white; text-align: center; padding: 30px; border-radius: 10px 10px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
            .logo { font-size: 2.5rem; font-weight: bold; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">INVENTORY</div>
              <h1>Welcome to INVENTORY!</h1>
            </div>
            <div class="content">
              <p>Hi ${firstName},</p>
              <p>Welcome to INVENTORY! Your email has been verified and your account is now active.</p>
              <p>You can now sign in and start using our platform.</p>
              <p>If you have any questions, feel free to contact our support team.</p>
              <p>Best regards,<br>The INVENTORY Team</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
}
