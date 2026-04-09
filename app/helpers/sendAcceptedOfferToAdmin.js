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

export const sendAcceptedOfferToAdmin = async (
  realtor,
  buyerInfo,
  address,
  basicOffer,
) => {
  let htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎉 Offer Accepted - Modern Realtor</title>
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
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);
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
      
      .success-badge {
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
      
      .success-icon {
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
        border-left: 4px solid #6366f1;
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
      
      .message-box {
        background-color: #4b5563;
        border: 1px solid #6b7280;
        border-radius: 8px;
        padding: 16px;
        font-style: italic;
        color: #e5e7eb;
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
        <h1>🎉 Offer Accepted!</h1>
        <p>A new offer has been successfully accepted on the platform</p>
      </div>
      
      <div class="content">
        <div class="success-badge">
          <svg class="success-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          New Accepted Offer
        </div>
        
        <div class="section">
          <h2 class="section-title">👤 Agent Information</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Agent Name:</span>
              <span class="info-value">${realtor.firstName} ${
                realtor.lastName
              }</span>
            </div>
            <div class="info-item">
              <span class="info-label">Agent ID:</span>
              <span class="info-value">#${basicOffer.agentId || ""}</span>
            </div>
          </div>
        </div>
        
        ${
          address?.street
            ? `
        <div class="section">
          <h2 class="section-title">🏠 Property Details</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Address:</span>
              <span class="info-value">${address.street}</span>
            </div>
            <div class="info-item">
              <span class="info-label">City:</span>
              <span class="info-value">${address.city?.name || ""}, ${
                address.state?.name || ""
              } ${address.zip || ""}</span>
            </div>
          </div>
        </div>
        `
            : ""
        }
        
        <div class="section">
          <h2 class="section-title">💰 Commission Details</h2>
          <div class="info-grid">
            ${
              basicOffer.commissionOfferPercentage
                ? `
            <div class="info-item">
              <span class="info-label">Commission :</span>
              <span class="info-value">${basicOffer.commissionOfferPercentage}%</span>
            </div>
            `
                : ""
            }
            ${
              basicOffer.commissionOfferFlatFee
                ? `
            <div class="info-item">
              <span class="info-label">Flat Fee:</span>
              <span class="info-value">$${Number(
                basicOffer.commissionOfferFlatFee,
              ).toLocaleString()}</span>
            </div>
            `
                : ""
            }
          </div>
        </div>
        
        ${
          basicOffer.message
            ? `
        <div class="section">
          <h2 class="section-title">💬 Agent Message</h2>
          <div class="message-box">
            "${basicOffer.message}"
          </div>
        </div>
        `
            : ""
        }
        
        <div class="technical-section">
          <h3 class="technical-title">📊 System Information</h3>
          <div class="technical-info">
            <strong>Created:</strong> ${new Date(
              basicOffer.createdAt,
            ).toLocaleString()}<br>
            ${
              basicOffer.buyerAgreementDocumentLink
                ? `<strong>Buyer Agreement:</strong> <a href="${basicOffer.buyerAgreementDocumentLink}" style="color: #818cf8;">View Document</a><br>`
                : ""
            }
            ${
              basicOffer.listingAgreementDocumentLink
                ? `<strong>Listing Agreement:</strong> <a href="${basicOffer.listingAgreementDocumentLink}" style="color: #818cf8;">View Document</a><br>`
                : ""
            }
            <strong>Address ID:</strong> ${address?.id || "N/A"} | 
            <strong>Buyer Info ID:</strong> ${buyerInfo?.id || "N/A"} | 
            <strong>Seller ID:</strong> ${basicOffer.sellerId || "N/A"} | 
            <strong>Buyer ID:</strong> ${basicOffer.buyerId || "N/A"}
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

  let textBody = `🎉 OFFER ACCEPTED - Modern Realtor

Agent Information:
• Agent: ${realtor.firstName} ${realtor.lastName}
• Agent ID: #${basicOffer.agentId || ""}

${
  address?.street
    ? `
Property Details:
• Address: ${address.street}
• Location: ${address.city?.name || ""}, ${address.state?.name || ""} ${
        address.zip || ""
      }
`
    : ""
}

Commission Details:
${
  basicOffer.commissionOfferPercentage
    ? `• Commission Percentage: ${basicOffer.commissionOfferPercentage}%`
    : ""
}
${
  basicOffer.commissionOfferFlatFee
    ? `• Flat Fee: $${Number(
        basicOffer.commissionOfferFlatFee,
      ).toLocaleString()}`
    : ""
}

${
  basicOffer.message
    ? `
Agent Message:
"${basicOffer.message}"
`
    : ""
}

System Information:
• Created: ${new Date(basicOffer.createdAt).toLocaleString()}
${
  basicOffer.buyerAgreementDocumentLink
    ? `• Buyer Agreement: ${basicOffer.buyerAgreementDocumentLink}`
    : ""
}
${
  basicOffer.listingAgreementDocumentLink
    ? `• Listing Agreement: ${basicOffer.listingAgreementDocumentLink}`
    : ""
}
• Address ID: ${address?.id || "N/A"}
• Buyer Info ID: ${buyerInfo?.id || "N/A"}
• Seller ID: ${basicOffer.sellerId || "N/A"}
• Buyer ID: ${basicOffer.buyerId || "N/A"}

---
Modern Realtor | Denver, CO
Professional Real Estate Platform
  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      subject: "Offer Accepted!",
      html: htmlBody,
      text: textBody,
    });
    console.log(sentEmail);
  } catch (error) {
    console.error("Error sending accepted offer email:", error);
    console.error("Full error details:", error.message, error.stack);
  }
};
