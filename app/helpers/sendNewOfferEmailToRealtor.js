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

export const sendNewOfferEmailToRealtor = async (
  realtor,
  buyerInfo,
  address,
  req,
  commissionOfferPercentage,
  commissionOfferFlatFee,
  link,
) => {
  let htmlBody = `<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>New Offer</title>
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
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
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
    
    .offer-text {
      font-size: 20px;
      font-weight: 600;
      color: #6366f1;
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
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
    }
    
    .btn a {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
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
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    }
    
    .btn-primary a {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: #ffffff !important;
    }
    
    @media all {
      .btn-primary table td:hover {
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%) !important;
        transform: translateY(-2px);
        box-shadow: 0 15px 35px -5px rgba(99, 102, 241, 0.6) !important;
      }
      .btn-primary a:hover {
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%) !important;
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

              <!-- START MAIN CONTENT AREA -->
              <tr>
                <td class="wrapper">
                  <p>Hey ${realtor.firstName},</p>
                  <p>You have a new offer!</p>
                  <p>
                      Created By: ${req.createdBy}
                    
                    ${
                      address
                        ? `<br> Address: ${
                            `${address.street} ${address.city.name}, ${address.state.name} ${address.zip}` ||
                            ""
                          }.`
                        : " "
                    } 
                    
                    <br>
                      Message: ${req.message}
                    
                    ${
                      buyerInfo?.timeline
                        ? `<br> Buyer Timeline: ${buyerInfo.timeline || ""}.`
                        : " "
                    } 
                    ${
                      buyerInfo?.budget
                        ? `<br> Budget: ${buyerInfo.budget || ""}.`
                        : " "
                    } 
                    ${
                      buyerInfo?.preApproved
                        ? `<br> Pre-approved: ${buyerInfo.preApproved || ""}.`
                        : " "
                    } 
                    ${
                      commissionOfferPercentage
                        ? `<br> Commission Amount: ${
                            commissionOfferPercentage || ""
                          }%`
                        : " "
                    } 
                    ${
                      commissionOfferFlatFee
                        ? `<br> Flat Fee Commission Amount: $${
                            commissionOfferFlatFee || ""
                          }`
                        : " "
                    } 
                  </p>
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="btn btn-primary">
                    <tbody>
                      <tr>
                        <td align="left">
                          <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                            <tbody>
                              <tr>
                                <td> <a href="${
                                  process.env.NEXT_PUBLIC_BASE_URL
                                }/api/auth/signin" target="_blank">Sign In to View Offer</a> </td>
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
                    <span class="apple-link">Denver, CO</span>
                    <br> Don't like these emails? <a href="${
                      process.env.NEXT_PUBLIC_BASE_URL
                    }protected/myAccount">Unsubscribe</a>.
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
                  
                      createdBy: ${req.createdBy}
                    
                    ${
                      address
                        ? `Address: ${
                            `${address.street} ${address.city.name}, ${address.state.name} ${address.zip}` ||
                            ""
                          }.`
                        : " "
                    } 
                    
                    
                      Message: ${req.message}
                    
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
                      commissionOfferPercentage
                        ? `Commission Amount: ${
                            commissionOfferPercentage || ""
                          }%`
                        : " "
                    } 
                    
                    ${
                      commissionOfferFlatFee
                        ? `Flat Fee Commission Amount: $${
                            commissionOfferFlatFee || ""
                          }`
                        : " "
                    } 
                  
  `;

  try {
    const sentEmail = await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: realtor.email,
      subject: "New Offer!",
      html: htmlBody,
      text: textBody,
    });
    console.log(sentEmail);
  } catch (error) {
    console.error("Error sending new offer email to realtor:", error);
    throw error;
  }
};
