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

export const sendReportToAdmin = async (report) => {
  const reportType = report.internal
    ? "Internal Support Request"
    : "User Support Request";

  let htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📝 New Report - Modern Realtor</title>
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
        padding: 32px 24px;
        text-align: center;
        color: white;
      }
      
      .header h1 {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 8px;
        text-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      
      .header p {
        font-size: 16px;
        opacity: 0.95;
        margin-top: 8px;
      }
      
      .content {
        padding: 32px 24px;
      }
      
      .notification-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        background-color: #059669;
        border-radius: 8px;
        margin-bottom: 24px;
        font-size: 14px;
        font-weight: 600;
        color: #d1fae5;
      }
      
      .notification-icon {
        width: 20px;
        height: 20px;
      }
      
      .section {
        background-color: #111827;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 20px;
        border: 1px solid #374151;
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
      
      .report-type-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        background-color: ${report.internal ? "#7c3aed" : "#1e40af"};
        color: ${report.internal ? "#ddd6fe" : "#93c5fd"};
        border: 1px solid ${report.internal ? "#8b5cf6" : "#3b82f6"};
      }
      
      .description-box {
        background-color: #1f2937;
        border: 1px solid #374151;
        border-radius: 8px;
        padding: 16px;
        margin-top: 12px;
      }
      
      .description-text {
        color: #f3f4f6;
        line-height: 1.6;
        white-space: pre-wrap;
        word-wrap: break-word;
      }
      
      .technical-section {
        background-color: #0f172a;
        border-radius: 8px;
        padding: 16px;
        margin-top: 20px;
        border: 1px solid #1e293b;
      }
      
      .technical-title {
        font-size: 14px;
        font-weight: 600;
        color: #10b981;
        margin-bottom: 12px;
      }
      
      .technical-info {
        font-size: 13px;
        color: #9ca3af;
        line-height: 1.8;
      }
      
      .footer {
        background-color: #111827;
        padding: 24px;
        text-align: center;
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
        <h1>📝 New Report Submitted!</h1>
        <p>A new report has been submitted on Modern Realtor</p>
      </div>
      
      <div class="content">
        <div class="notification-badge">
          <svg class="notification-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
          </svg>
          New Report
        </div>
        
        <div class="section">
          <h2 class="section-title">📋 Report Information</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Report Type:</span>
              <span class="info-value">
                <span class="report-type-badge">
                  ${reportType}
                </span>
              </span>
            </div>
            <div class="info-item">
              <span class="info-label">Email:</span>
              <span class="info-value">${report.email}</span>
            </div>
            ${
              report.phoneNumber
                ? `
            <div class="info-item">
              <span class="info-label">Phone:</span>
              <span class="info-value">${report.phoneNumber}</span>
            </div>
            `
                : ""
            }
          </div>
          
          <div style="margin-top: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; color: #f9fafb; margin-bottom: 8px;">Description:</h3>
            <div class="description-box">
              <p class="description-text">${report.description}</p>
            </div>
          </div>
        </div>
        
        <div class="technical-section">
          <h3 class="technical-title">📊 System Information</h3>
          <div class="technical-info">
            <strong>Submitted:</strong> ${new Date(
              report.createdAt || new Date(),
            ).toLocaleString()}<br>
            <strong>Report ID:</strong> ${report.id || "Pending"}<br>
            <strong>Internal Report:</strong> ${report.internal ? "Yes" : "No"}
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

  let textBody = `📝 NEW REPORT SUBMITTED - Modern Realtor

Report Information:
• Report Type: ${reportType}
• Email: ${report.email}
${report.phoneNumber ? `• Phone: ${report.phoneNumber}` : ""}

Description:
${report.description}

System Information:
• Submitted: ${new Date(report.createdAt || new Date()).toLocaleString()}
• Report ID: ${report.id || "Pending"}
• Internal Report: ${report.internal ? "Yes" : "No"}

---
Modern Realtor | Denver, CO
Professional Real Estate Platform
  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      subject: `📝 New ${reportType} - ${report.email}`,
      html: htmlBody,
      text: textBody,
    });
    console.log("Report notification sent to admin:", sentEmail);
  } catch (error) {
    console.error("Error sending report notification:", error);
    console.error("Full error details:", error.message, error.stack);
  }
};
