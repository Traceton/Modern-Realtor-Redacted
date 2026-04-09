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

export const sendAcceptedOfferToRealtor = async (
  realtor,
  buyerInfo,
  address,
  basicOffer,
  link,
) => {
  let htmlBody = `<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>Offer Accepted</title>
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
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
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
    
    .greeting {
      font-size: 18px;
      font-weight: 600;
      color: #f1f5f9;
      margin-bottom: 20px;
    }
    
    .offer-accepted-text {
      font-size: 20px;
      font-weight: 600;
      color: #10b981;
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
    }
    /* -------------------------------------
    BUTTONS
------------------------------------- */
    
    .btn {
      box-sizing: border-box;
      min-width: 100% !important;
      width: 100%;
    }
    
    .btn > tbody > tr > td {
      padding-bottom: 16px;
    }
    
    .btn table {
      width: auto;
    }
    
    .btn table td {
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.4);
    }
    
    .btn a {
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      border: none;
      border-radius: 8px;
      box-sizing: border-box;
      color: #ffffff !important;
      cursor: pointer;
      display: inline-block;
      font-size: 16px;
      font-weight: 600;
      margin: 0;
      padding: 14px 28px;
      text-decoration: none;
      text-transform: none;
      transition: all 0.3s ease;
    }
    
    .btn-primary table td {
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
    }
    
    .btn-primary a {
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      color: #ffffff !important;
    }
    
    @media all {
      .btn-primary table td:hover {
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%) !important;
        transform: translateY(-2px);
        box-shadow: 0 15px 35px -5px rgba(59, 130, 246, 0.6) !important;
      }
      .btn-primary a:hover {
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%) !important;
        transform: translateY(-2px);
      }
    }
    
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
      .btn table {
        max-width: 100% !important;
        width: 100% !important;
      }
      .btn a {
        font-size: 16px !important;
        max-width: 100% !important;
        width: 100% !important;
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
                  <h1 class="header-title">🎉 Offer Accepted!</h1>
                </td>
              </tr>
              <!-- END HEADER -->

              <!-- START MAIN CONTENT AREA -->
              <tr>
                <td class="wrapper">
                  <p class="greeting">Hello ${realtor.firstName}!</p>
                  <p class="offer-accepted-text">Great news! Your offer has been accepted! 🏡</p>
                  
                  <div class="details-container">
                    <h3 style="color: #f1f5f9; margin-top: 0; margin-bottom: 16px;">Offer Details</h3>
                    ${
                      address
                        ? `<div class="detail-item"><span class="detail-label">Property Address:</span><br><span class="detail-value">${
                            `${address.street} ${address.city.name}, ${address.state.name} ${address.zip}` ||
                            ""
                          }</span></div>`
                        : ""
                    } 
                    
                    ${
                      buyerInfo?.timeline
                        ? `<div class="detail-item"><span class="detail-label">Buyer Timeline:</span><br><span class="detail-value">${
                            buyerInfo.timeline || ""
                          }</span></div>`
                        : ""
                    } 
                    ${
                      buyerInfo?.budget
                        ? `<div class="detail-item"><span class="detail-label">Budget:</span><br><span class="detail-value">${
                            buyerInfo.budget || ""
                          }</span></div>`
                        : ""
                    } 
                    ${
                      buyerInfo?.preApproved
                        ? `<div class="detail-item"><span class="detail-label">Pre-approved:</span><br><span class="detail-value">${
                            buyerInfo.preApproved || ""
                          }</span></div>`
                        : ""
                    } 
                    ${
                      basicOffer.commissionOfferPercentage
                        ? `<div class="detail-item"><span class="detail-label">Accepted Commission Amount:</span><br><span class="detail-value">${
                            basicOffer.commissionOfferPercentage || ""
                          }%</span></div>`
                        : ""
                    } 
                    ${
                      basicOffer.commissionOfferFlatFee
                        ? `<div class="detail-item"><span class="detail-label">Accepted Flat Fee Commission:</span><br><span class="detail-value">$${
                            basicOffer.commissionOfferFlatFee || ""
                          }</span></div>`
                        : ""
                    } 
                  </div>
                  
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="btn btn-primary">
                    <tbody>
                      <tr>
                        <td align="center">
                          <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                            <tbody>
                              <tr>
                                <td> <a href="${
                                  process.env.NEXT_PUBLIC_BASE_URL
                                }/api/auth/signin" target="_blank">Sign In to View Details</a> </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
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

  let textBody = `
   Hey ${realtor.firstName},
                  You have a new offer!
                    
                    ${
                      address
                        ? `Address: ${
                            `${address.street} ${address.city.name}, ${address.state.name} ${address.zip}` ||
                            ""
                          }.`
                        : " "
                    } 
                    
                    ${
                      buyerInfo?.timeline
                        ? `Buyer Timeline: ${buyerInfo.timeline || ""}.`
                        : " "
                    } 
                      
                    
                    ${
                      buyerInfo?.budget
                        ? `Budget: ${buyerInfo.budget || ""}.`
                        : " "
                    } 
                    
                    ${
                      buyerInfo?.preApproved
                        ? `Pre-approved: ${buyerInfo.preApproved || ""}.`
                        : " "
                    } 
                    
                    ${
                      basicOffer.commissionOfferPercentage
                        ? `Accepted Commission Amount: ${
                            basicOffer.commissionOfferPercentage || ""
                          }%`
                        : " "
                    } 
                    
                    ${
                      basicOffer.commissionOfferFlatFee
                        ? `Accepted Flat Fee Commission Amount: $${
                            basicOffer.commissionOfferFlatFee || ""
                          }`
                        : " "
                    } 
                  
  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: realtor.email,
      subject: "Offer Accepted!",
      html: htmlBody,
      text: textBody,
    });
    console.log(sentEmail);
  } catch (error) {
    console.error("Error sending offer accepted email to realtor:", error);
    throw error;
  }
};
