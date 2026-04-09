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

export const sendOfferToAdmin = async (
  buyerInfo,
  address,
  req,
  commissionOfferPercentage,
  commissionOfferFlatFee,
  agentId,
  basicOffer,
) => {
  let htmlBody = `<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>New Offer Submitted</title>
    <style media="all" type="text/css">
    /* -------------------------------------
    GLOBAL RESETS
------------------------------------- */
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      font-size: 16px;
      line-height: 1.5;
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%;
    }
    
    table {
      border-collapse: separate;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
      width: 100%;
    }
    
    table td {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      font-size: 16px;
      vertical-align: top;
    }
    /* -------------------------------------
    BODY & CONTAINER
------------------------------------- */
    
    body {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
      margin: 0;
      padding: 0;
      min-height: 100vh;
    }
    
    .body {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
      width: 100%;
    }
    
    .container {
      margin: 0 auto !important;
      max-width: 600px;
      padding: 0;
      padding-top: 32px;
      width: 600px;
    }
    
    .content {
      box-sizing: border-box;
      display: block;
      margin: 0 auto;
      max-width: 600px;
      padding: 0;
    }
    /* -------------------------------------
    HEADER, FOOTER, MAIN
------------------------------------- */
    
    .main {
      background: rgba(30, 41, 59, 0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(51, 65, 85, 0.8);
      border-radius: 16px;
      width: 100%;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
    }
    
    .header {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%);
      border-radius: 15px 15px 0 0;
      padding: 24px;
      text-align: center;
    }
    
    .header-title {
      color: white;
      font-size: 24px;
      font-weight: 700;
      margin: 0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .wrapper {
      box-sizing: border-box;
      padding: 32px;
    }
    
    .footer {
      clear: both;
      padding: 24px 32px;
      text-align: center;
      width: 100%;
      border-top: 1px solid rgba(51, 65, 85, 0.6);
    }
    
    .footer td,
    .footer p,
    .footer span,
    .footer a {
      color: #94a3b8;
      font-size: 14px;
      text-align: center;
    }
    /* -------------------------------------
    TYPOGRAPHY
------------------------------------- */
    
    p {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      font-size: 16px;
      font-weight: normal;
      margin: 0;
      margin-bottom: 16px;
      color: #e2e8f0;
    }
    
    .alert-text {
      font-size: 20px;
      font-weight: 600;
      color: #f59e0b;
      margin-bottom: 24px;
    }
    
    .details-container {
      background: rgba(51, 65, 85, 0.4);
      border-radius: 12px;
      padding: 24px;
      margin: 24px 0;
      border: 1px solid rgba(71, 85, 105, 0.6);
    }
    
    .detail-item {
      color: #cbd5e1;
      margin-bottom: 12px;
      line-height: 1.6;
    }
    
    .detail-label {
      color: #94a3b8;
      font-weight: 500;
    }
    
    .detail-value {
      color: #f1f5f9;
      font-weight: 600;
    }
    
    a {
      color: #60a5fa;
      text-decoration: underline;
    
    /* -------------------------------------
    OTHER STYLES THAT MIGHT BE USEFUL
------------------------------------- */
    
    .last {
      margin-bottom: 0;
    }
    
    .first {
      margin-top: 0;
    }
    
    .align-center {
      text-align: center;
    }
    
    .align-right {
      text-align: right;
    }
    
    .align-left {
      text-align: left;
    }
    
    .text-link {
      color: #60a5fa !important;
      text-decoration: underline !important;
    }
    
    .clear {
      clear: both;
    }
    
    .mt0 {
      margin-top: 0;
    }
    
    .mb0 {
      margin-bottom: 0;
    }
    
    .preheader {
      color: transparent;
      display: none;
      height: 0;
      max-height: 0;
      max-width: 0;
      opacity: 0;
      overflow: hidden;
      mso-hide: all;
      visibility: hidden;
      width: 0;
    }
    
    .powered-by a {
      text-decoration: none;
    }
    
    /* -------------------------------------
    RESPONSIVE AND MOBILE FRIENDLY STYLES
------------------------------------- */
    
    @media only screen and (max-width: 640px) {
      .main p,
      .main td,
      .main span {
        font-size: 16px !important;
      }
      .wrapper {
        padding: 16px !important;
      }
      .content {
        padding: 0 !important;
      }
      .container {
        padding: 0 !important;
        padding-top: 16px !important;
        width: 100% !important;
      }
      .main {
        border-left-width: 0 !important;
        border-radius: 0 !important;
        border-right-width: 0 !important;
      }
      .details-container {
        padding: 16px !important;
      }
      .header {
        padding: 16px !important;
      }
      .header-title {
        font-size: 20px !important;
      }
    }
    
    /* -------------------------------------
    PRESERVE THESE STYLES IN THE HEAD
------------------------------------- */
    
    @media all {
      .ExternalClass {
        width: 100%;
      }
      .ExternalClass,
      .ExternalClass p,
      .ExternalClass span,
      .ExternalClass font,
      .ExternalClass td,
      .ExternalClass div {
        line-height: 100%;
      }
      .apple-link a {
        color: inherit !important;
        font-family: inherit !important;
        font-size: inherit !important;
        font-weight: inherit !important;
        line-height: inherit !important;
        text-decoration: none !important;
      }
      #MessageViewBody a {
        color: inherit;
        text-decoration: none;
        font-size: inherit;
        font-family: inherit;
        font-weight: inherit;
        line-height: inherit;
      }
    }
    </style>
  </head>
  <body>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="body">
      <tr>
        <td>&nbsp;</td>
        <td class="container">
          <div class="content">

            <!-- START CENTERED WHITE CONTAINER -->
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="main">
              <!-- START HEADER -->
              <tr>
                <td class="header">
                  <h1 class="header-title">🏠 New Offer Submitted</h1>
                </td>
              </tr>
              <!-- END HEADER -->

              <!-- START MAIN CONTENT AREA -->
              <tr>
                <td class="wrapper">
                  <p class="alert-text">A new offer has been submitted!</p>
                  
                  <div class="details-container">
                    <h3 style="color: #f1f5f9; margin-top: 0; margin-bottom: 16px;">Offer Details</h3>
                    
                    ${
                      address?.street
                        ? `<div class="detail-item"><span class="detail-label">Property Address:</span><br><span class="detail-value">${
                            address?.street || ""
                          } ${address?.city.name || ""}, ${
                            address?.state.name || ""
                          } ${address?.zip || ""}</span></div>`
                        : ""
                    }
                    
                    <div class="detail-item"><span class="detail-label">Message:</span><br><span class="detail-value">${
                      req.message
                    }</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Commission Amount:</span><br><span class="detail-value">${commissionOfferPercentage}%</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Flat Fee Commission Amount:</span><br><span class="detail-value">$${commissionOfferFlatFee}</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Created:</span><br><span class="detail-value">${
                      basicOffer.createdAt
                    }</span></div>
                  </div>
                  
                  <div class="details-container">
                    <h3 style="color: #f1f5f9; margin-top: 0; margin-bottom: 16px;">System Information</h3>
                    
                    <div class="detail-item"><span class="detail-label">Address ID:</span> <span class="detail-value">${
                      address?.id || ""
                    }</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Buyer Info ID:</span> <span class="detail-value">${
                      buyerInfo?.id || ""
                    }</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Seller ID:</span> <span class="detail-value">${
                      req.sellerId || ""
                    }</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Buyer ID:</span> <span class="detail-value">${
                      req.buyerId || ""
                    }</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Agent ID:</span> <span class="detail-value">${agentId}</span></div>
                    
                    <div class="detail-item"><span class="detail-label">Created By:</span> <span class="detail-value">${
                      req.createdBy
                    }</span></div>
                    
                    ${
                      req.buyerAgreementDocumentLink
                        ? `<div class="detail-item"><span class="detail-label">Buyer Agreement Document:</span><br><a href="${req.buyerAgreementDocumentLink}" style="color: #60a5fa;">View Document</a></div>`
                        : ""
                    }
                    
                    ${
                      req.listingAgreementDocumentLink
                        ? `<div class="detail-item"><span class="detail-label">Listing Agreement Document:</span><br><a href="${req.listingAgreementDocumentLink}" style="color: #60a5fa;">View Document</a></div>`
                        : ""
                    }
                  </div>
                </td>
              </tr>

              <!-- END MAIN CONTENT AREA -->
              </table>

            <!-- START FOOTER -->
            <div class="footer">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="content-block">
                    <span class="apple-link">The Modern Realtor • Denver, CO</span>
                    <br> <a href="${
                      process.env.NEXT_PUBLIC_BASE_URL
                    }protected/myAccount">Manage Preferences</a>
                  </td>
                </tr>
                
              </table>
            </div>

            <!-- END FOOTER -->
            
<!-- END CENTERED WHITE CONTAINER --></div>
        </td>
        <td>&nbsp;</td>
      </tr>
    </table>
  </body>
</html>`;

  let textBody = `New offer sent!
                                    Address: ${address?.street || ""} ${
                                      address?.city.name || ""
                                    }, ${address?.state.name || ""} ${address?.zip || ""}
                    
                      Message: ${req.message}
                    
                      Commission Amount: ${commissionOfferPercentage}%.

                      Flat Fee Commission Amount: $${commissionOfferFlatFee}.
                      
                      addressId : ${address?.id || ""}
                      
                      sellerId: ${req.sellerId || ""}

                      buyerId: ${req.buyerId || ""}
                      
                      agentId: ${agentId}
                      
                      createdBy: ${req.createdBy}

                      buyerAgreementDocumentLink: ${
                        req.buyerAgreementDocumentLink || ""
                      }
                      
                      listingAgreementDocumentLink: ${
                        req.listingAgreementDocumentLink || ""
                      }
                      
                      createdAt: ${basicOffer.createdAt}
                  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      subject: "New Offer!",
      html: htmlBody,
      text: textBody,
    });
    console.log(sentEmail);
  } catch (error) {
    console.error("Error sending offer notification to admin:", error);
    throw error;
  }
};
