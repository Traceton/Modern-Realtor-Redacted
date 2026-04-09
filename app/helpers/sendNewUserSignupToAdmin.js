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

export const sendNewUserSignupToAdmin = async (user) => {
  const roleNames = {
    1: "Super Admin",
    2: "Regional Admin",
    3: "Real Estate Agent",
    4: "Seller",
    5: "Buyer",
    6: "Buyer & Seller",
  };

  const roleName = roleNames[user.roleId] || "Unknown Role";

  let htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎯 New User Registration - Modern Realtor</title>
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
        background: linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%);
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
      
      .notification-badge {
        display: inline-flex;
        align-items: center;
        background-color: #065f46;
        color: #10b981;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 24px;
        border: 1px solid #059669;
      }
      
      .notification-icon {
        width: 16px;
        height: 16px;
        margin-right: 8px;
        fill: currentColor;
      }
      
      .section {
        background-color: #374151;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 24px;
        border-left: 4px solid #10b981;
        border: 1px solid #4b5563;
      }
      
      .section-title {
        font-size: 18px;
        font-weight: 600;
        color: #f9fafb;
        margin-bottom: 16px;
      }
      
      .info-grid {
        display: grid;
        gap: 12px;
      }
      
      .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 0;
      }
      
      .info-label {
        font-weight: 500;
        color: #9ca3af;
        flex: 0 0 40%;
      }
      
      .info-value {
        color: #f3f4f6;
        font-weight: 500;
        flex: 1;
        text-align: right;
      }
      
      .role-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      
      .role-agent {
        background-color: #1e40af;
        color: #93c5fd;
        border: 1px solid #3b82f6;
      }
      
      .role-seller {
        background-color: #7c2d12;
        color: #fed7aa;
        border: 1px solid #ea580c;
      }
      
      .role-buyer {
        background-color: #166534;
        color: #bbf7d0;
        border: 1px solid #22c55e;
      }
      
      .role-both {
        background-color: #6b21a8;
        color: #e9d5ff;
        border: 1px solid #a855f7;
      }
      
      .role-admin {
        background-color: #7f1d1d;
        color: #fecaca;
        border: 1px solid #ef4444;
      }
      
      .technical-section {
        background-color: #2d3748;
        border-radius: 8px;
        padding: 16px;
        margin-top: 24px;
        border-left: 3px solid #718096;
        border: 1px solid #4a5568;
      }
      
      .technical-title {
        font-size: 14px;
        font-weight: 600;
        color: #cbd5e0;
        margin-bottom: 12px;
      }
      
      .technical-info {
        font-size: 12px;
        color: #a0aec0;
        line-height: 1.4;
      }
      
      .footer {
        background-color: #111827;
        text-align: center;
        padding: 24px;
        color: #9ca3af;
        font-size: 14px;
        border-top: 1px solid #374151;
      }
      
      .logo {
        font-weight: 700;
        color: #f3f4f6;
        margin-bottom: 8px;
      }
      
      @media only screen and (max-width: 600px) {
        .email-container {
          margin: 0 16px;
        }
        
        .content, .header {
          padding: 24px 20px;
        }
        
        .section {
          padding: 20px;
        }
        
        .info-item {
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }
        
        .info-value {
          text-align: left;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">
        <h1>🎯 New User Registration!</h1>
        <p>A new user has joined the Modern Realtor platform</p>
      </div>
      
      <div class="content">
        <div class="notification-badge">
          <svg class="notification-icon" viewBox="0 0 20 20" fill="currentColor">
            <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
          </svg>
          New Registration
        </div>
        
        <div class="section">
          <h2 class="section-title">👤 User Information</h2>
          <div class="info-grid">
            ${
              user.firstName || user.lastName
                ? `
            <div class="info-item">
              <span class="info-label">Name:</span>
              <span class="info-value">${
                (user.firstName || "") + " " + (user.lastName || "")
              }</span>
            </div>
            `
                : ""
            }
            <div class="info-item">
              <span class="info-label">Email:</span>
              <span class="info-value">${user.email}</span>
            </div>
            <div class="info-item">
              <span class="info-label">User Type:</span>
              <span class="info-value">
                <span class="role-badge ${getRoleBadgeClass(user.roleId)}">
                  ${roleName}
                </span>
              </span>
            </div>
            ${
              user.phoneNumber
                ? `
            <div class="info-item">
              <span class="info-label">Phone:</span>
              <span class="info-value">${user.phoneNumber}</span>
            </div>
            `
                : ""
            }
          </div>
        </div>
        
        <div class="technical-section">
          <h3 class="technical-title">📊 System Information</h3>
          <div class="technical-info">
            <strong>Registered:</strong> ${new Date(
              user.createdAt || new Date(),
            ).toLocaleString()}<br>
            <strong>User ID:</strong> ${user.id || "Pending"}<br>
            <strong>Role ID:</strong> ${user.roleId}<br>
            <strong>Email Verified:</strong> ${
              user.emailVerified ? "Yes" : "Pending"
            }<br>
            <strong>IP Address:</strong> ${user.registrationIp || "Not tracked"}
          </div>
        </div>
      </div>
      
      <div class="footer">
        <div class="logo">Modern Realtor</div>
        <p>Denver, CO • Professional Real Estate Platform</p>
      </div>
    </div>
  </body>
</html>`;

  function getRoleBadgeClass(roleId) {
    switch (roleId) {
      case 1:
      case 2:
        return "role-admin";
      case 3:
        return "role-agent";
      case 4:
        return "role-seller";
      case 5:
        return "role-buyer";
      case 6:
        return "role-both";
      default:
        return "role-agent";
    }
  }

  let textBody = `🎯 NEW USER REGISTRATION - Modern Realtor

User Information:
${
  user.firstName || user.lastName
    ? `• Name: ${(user.firstName || "") + " " + (user.lastName || "")}`
    : ""
}
• Email: ${user.email}
• User Type: ${roleName}
${user.phone ? `• Phone: ${user.phone}` : ""}



System Information:
• Registered: ${new Date(user.createdAt || new Date()).toLocaleString()}
• User ID: ${user.id || "Pending"}
• Role ID: ${user.roleId}
• Email Verified: ${user.emailVerified ? "Yes" : "Pending"}
• IP Address: ${user.registrationIp || "Not tracked"}

---
Modern Realtor | Denver, CO
Professional Real Estate Platform
  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      subject: `🎯 New ${roleName} Registration - ${user.email}`,
      html: htmlBody,
      text: textBody,
    });
    console.log("New user signup notification sent to admin:", sentEmail);
  } catch (error) {
    console.error("Error sending new user signup notification:", error);
    console.error("Full error details:", error.message, error.stack);
  }
};
