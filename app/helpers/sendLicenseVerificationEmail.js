// Require:
import nodemailer from "nodemailer";

// Create Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sendLicenseVerificationEmail = async (
  email,
  firstName,
  lastName,
) => {
  const domain =
    process.env.NEXT_PUBLIC_BASE_URL || "https://modern-realtors.com";

  let htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>License Verification in Progress - The Modern Realtor</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        line-height: 1.6;
        background-color: #111827;
        color: #f3f4f6;
      }
      
      .email-container {
        max-width: 600px;
        margin: 0 auto;
        background-color: #1f2937;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        border: 1px solid #374151;
      }
      
      .header {
        background: linear-gradient(135deg, #6366f1 0%, #4f46e5 50%, #4338ca 100%);
        color: white;
        padding: 32px 24px;
        text-align: center;
      }
      
      .header h1 {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 8px;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
      
      .header p {
        font-size: 16px;
        opacity: 0.95;
      }
      
      .content {
        padding: 32px 24px;
      }
      
      .greeting {
        font-size: 20px;
        font-weight: 600;
        color: #f9fafb;
        margin-bottom: 20px;
      }
      
      .message {
        font-size: 16px;
        color: #d1d5db;
        margin-bottom: 20px;
      }
      
      .info-box {
        background-color: #374151;
        border-radius: 12px;
        padding: 24px;
        margin: 24px 0;
        border-left: 4px solid #f59e0b;
        border: 1px solid #4b5563;
      }
      
      .info-box-title {
        font-size: 18px;
        font-weight: 600;
        color: #fbbf24;
        margin-bottom: 12px;
        display: flex;
        align-items: center;
      }
      
      .info-icon {
        width: 24px;
        height: 24px;
        margin-right: 8px;
      }
      
      .info-list {
        list-style: none;
        padding: 0;
        margin: 16px 0;
      }
      
      .info-list li {
        padding: 12px 0;
        border-bottom: 1px solid #4b5563;
        color: #d1d5db;
        display: flex;
        align-items: start;
      }
      
      .info-list li:last-child {
        border-bottom: none;
      }
      
      .check-icon {
        width: 20px;
        height: 20px;
        margin-right: 12px;
        flex-shrink: 0;
        margin-top: 2px;
      }
      
      .timeline-box {
        background-color: #374151;
        border-radius: 12px;
        padding: 20px;
        margin: 24px 0;
        text-align: center;
        border: 1px solid #4b5563;
      }
      
      .timeline-text {
        font-size: 18px;
        font-weight: 600;
        color: #10b981;
        margin-bottom: 8px;
      }
      
      .timeline-subtext {
        font-size: 14px;
        color: #9ca3af;
      }
      
      .cta-button {
        display: inline-block;
        background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
        color: white;
        padding: 16px 32px;
        text-decoration: none;
        border-radius: 10px;
        font-weight: 600;
        font-size: 16px;
        margin: 24px 0;
        transition: transform 0.2s, box-shadow 0.2s;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
      }
      
      .cta-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
      }
      
      .footer {
        background-color: #111827;
        padding: 24px;
        text-align: center;
        border-top: 1px solid #374151;
      }
      
      .footer p {
        color: #9ca3af;
        font-size: 14px;
        margin-bottom: 8px;
      }
      
      .footer a {
        color: #6366f1;
        text-decoration: none;
      }
      
      .footer a:hover {
        text-decoration: underline;
      }
      
      @media only screen and (max-width: 620px) {
        .email-container {
          border-radius: 0;
          border-left: none;
          border-right: none;
        }
        
        .header h1 {
          font-size: 24px;
        }
        
        .content {
          padding: 24px 16px;
        }
        
        .cta-button {
          display: block;
          text-align: center;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">
        <h1>🎉 Welcome to The Modern Realtor!</h1>
        <p>We're verifying your license</p>
      </div>
      
      <div class="content">
        <p class="greeting">Hi ${firstName} ${lastName},</p>
        
        <p class="message">
          Thank you for joining The Modern Realtor! Your account has been successfully created, and we're excited to have you on our platform.
        </p>
        
        <div class="info-box">
          <h2 class="info-box-title">
            <svg class="info-icon" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
            </svg>
            License Verification in Progress
          </h2>
          <p style="color: #d1d5db; margin-bottom: 16px;">
            We are currently verifying your real estate license. This process typically takes up to <strong>1 business day</strong>.
          </p>
        </div>
        
        <div class="timeline-box">
          <p class="timeline-text">⏱️ Estimated Time: Up to 1 Business Day</p>
          <p class="timeline-subtext">We'll notify you as soon as verification is complete</p>
        </div>
        
        <p class="message">
          <strong>What you can do now:</strong>
        </p>
        
        <ul class="info-list">
          <li>
            <svg class="check-icon" fill="#10b981" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span><strong>Access the platform immediately</strong> - You can start using all features right away</span>
          </li>
          <li>
            <svg class="check-icon" fill="#10b981" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span><strong>Complete your profile</strong> - Add photos, bio, and service areas</span>
          </li>
          <li>
            <svg class="check-icon" fill="#10b981" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span><strong>Connect with clients</strong> - Start receiving and responding to inquiries</span>
          </li>
          <li>
            <svg class="check-icon" fill="#f59e0b" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
            </svg>
            <span><strong>Note:</strong> Your profile will display a "Not Verified" badge until verification is complete</span>
          </li>
        </ul>
        
        <p class="message" style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #374151;">
          If you have any questions or need assistance, feel free to reach out to our support team.
        </p>
      </div>
      
      <div class="footer">
        <p>
          <strong>The Modern Realtor</strong><br>
          Connecting agents with clients in a modern way
        </p>
        <p>
          <a href="${domain}/unprotected/getHelp">Get Help</a> • 
          <a href="${domain}/terms">Terms</a> • 
          <a href="${domain}/privacy">Privacy</a>
        </p>
      </div>
    </div>
  </body>
</html>`;

  let textBody = `
Welcome to The Modern Realtor!

Hi ${firstName} ${lastName},

Thank you for joining The Modern Realtor! Your account has been successfully created.

LICENSE VERIFICATION IN PROGRESS
We are currently verifying your real estate license. This process typically takes up to 1 business day.

WHAT YOU CAN DO NOW:
✓ Access the platform immediately - You can start using all features right away
✓ Complete your profile - Add photos, bio, and service areas
✓ Connect with clients - Start receiving and responding to inquiries
⚠ Note: Your profile will display a "Not Verified" badge until verification is complete

Estimated Time: Up to 1 Business Day
We'll notify you as soon as verification is complete.

Go to Your Dashboard: ${domain}/protected/agent

If you have any questions or need assistance, feel free to reach out to our support team.

The Modern Realtor
Connecting agents with clients in a modern way

Get Help: ${domain}/unprotected/getHelp
Terms: ${domain}/terms
Privacy: ${domain}/privacy
`;

  try {
    await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: email,
      subject: "🎉 Welcome! Your License Verification is in Progress",
      html: htmlBody,
      text: textBody,
    });
    return { success: true };
  } catch (error) {
    console.error("Error sending license verification email:", error);
    return { success: false, error: error.message };
  }
};
