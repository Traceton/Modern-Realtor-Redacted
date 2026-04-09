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

export const sendSignInEmail = async (email, url, provider) => {
  const domain =
    process.env.NEXT_PUBLIC_BASE_URL || "https://modern-realtors.com";
  const escapedEmail = email.replace(/\./g, "&#8203;.");

  let htmlBody = `<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <meta name="x-apple-disable-message-reformatting">
    <title>Sign in to The Modern Realtor</title>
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
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
      min-height: 100vh;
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
    
    .body {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
      width: 100%;
    }
    
    .container {
      margin: 0 auto !important;
      max-width: 600px;
      padding: 32px 16px;
      width: 100%;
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
      overflow: hidden;
    }
    
    .header {
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
      padding: 32px 24px;
      text-align: center;
      border-radius: 16px 16px 0 0;
    }
    
    .header-logo {
      margin-bottom: 16px;
    }
    
    .header-title {
      color: white;
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 8px 0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .header-subtitle {
      color: rgba(255, 255, 255, 0.9);
      font-size: 16px;
      font-weight: 400;
      margin: 0;
    }
    
    .wrapper {
      box-sizing: border-box;
      padding: 32px 24px;
    }
    
    .content-block {
      padding-bottom: 16px;
      padding-top: 0;
    }
    
    .footer {
      clear: both;
      margin-top: 16px;
      text-align: center;
      width: 100%;
      padding: 24px;
      background: rgba(15, 23, 42, 0.8);
      border-radius: 0 0 16px 16px;
    }
    
    .footer td,
    .footer p,
    .footer span,
    .footer a {
      color: rgba(148, 163, 184, 0.8);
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
      line-height: 1.6;
    }
    
    a {
      color: #06b6d4;
      text-decoration: underline;
    }
    
    /* -------------------------------------
    BUTTONS
------------------------------------- */
    
    .btn {
      box-sizing: border-box;
      width: 100%;
      margin-bottom: 16px;
    }
    
    .btn > tbody > tr > td {
      padding-bottom: 16px;
    }
    
    .btn table {
      width: auto;
    }
    
    .btn table td {
      background-color: #ffffff;
      border-radius: 12px;
      text-align: center;
    }
    
    .btn a {
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
      border-radius: 12px;
      box-sizing: border-box;
      color: white !important;
      cursor: pointer;
      display: inline-block;
      font-size: 18px;
      font-weight: 600;
      margin: 0;
      padding: 16px 32px;
      text-decoration: none;
      text-transform: capitalize;
      min-width: 200px;
      box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.3);
      transition: all 0.2s ease;
      border: 2px solid transparent;
    }
    
    .btn-primary a:hover {
      background: linear-gradient(135deg, #0891b2 0%, #2563eb 50%, #7c3aed 100%);
      box-shadow: 0 15px 35px -5px rgba(6, 182, 212, 0.4);
    }
    
    .btn-primary table td {
      background-color: transparent;
    }
    
    .btn-primary a {
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
      border-color: transparent;
    }
    
    /* -------------------------------------
    OTHER STYLES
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
      color: #06b6d4 !important;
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
        padding: 24px !important;
      }
      .content {
        padding: 0 !important;
      }
      .container {
        padding: 16px !important;
        width: 100% !important;
      }
      .main {
        border-left-width: 0 !important;
        border-radius: 12px !important;
        border-right-width: 0 !important;
      }
      .btn table {
        width: 100% !important;
      }
      .btn a {
        width: 100% !important;
        padding: 14px 24px !important;
        font-size: 16px !important;
      }
      .header-title {
        font-size: 24px !important;
      }
    }
    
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
      .btn-primary table td:hover {
        background-color: transparent !important;
      }
      .btn-primary a:hover {
        background: linear-gradient(135deg, #0891b2 0%, #2563eb 50%, #7c3aed 100%) !important;
        border-color: transparent !important;
      }
    }
    </style>
  </head>
  <body>
    <span class="preheader">Sign in to your Modern Realtor account with this magic link.</span>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="body">
      <tr>
        <td>&nbsp;</td>
        <td class="container">
          <div class="content">
            
            <!-- START CENTERED WHITE CONTAINER -->
            <table role="presentation" class="main">
              
              <!-- START MAIN CONTENT AREA -->
              <tr>
                <td class="wrapper">
                  <div class="header">
                    <div class="header-logo">
                      <img src="${domain}/logos/full_logo_transparent.png" alt="The Modern Realtor" width="200" style="max-width: 200px; height: auto;" />
                    </div>
                    <h1 class="header-title">Welcome back!</h1>
                    <p class="header-subtitle">Sign in to your account</p>
                  </div>
                  
                  <div style="padding: 32px 24px;">
                    <p style="margin-top: 0;">Hi there,</p>
                    
                    <p>You requested to sign in to your <strong>Modern Realtor</strong> account. Click the button below to sign in securely:</p>
                    
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="btn btn-primary">
                      <tbody>
                        <tr>
                          <td align="center">
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                              <tbody>
                                <tr>
                                  <td>
                                    <a href="${url}" target="_blank">Sign in to Modern Realtor</a>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    
                    <p>This link will expire in 24 hours for your security.</p>
                    
                    <p style="margin-bottom: 8px;"><strong>For your security:</strong></p>
                    <ul style="color: #e2e8f0; padding-left: 20px; margin: 0 0 16px 0;">
                      <li>Only click this link if you requested to sign in</li>
                      <li>This email was sent to: <strong>${escapedEmail}</strong></li>
                      <li>If you didn't request this, you can safely ignore this email</li>
                    </ul>
                    
                    <p style="font-size: 14px; color: #94a3b8; margin-bottom: 0;">Having trouble with the button? Copy and paste this link into your browser:</p>
                    <p style="font-size: 14px; color: #06b6d4; word-break: break-all; margin-top: 8px;">${url}</p>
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
                    <span class="apple-link">© 2024 The Modern Realtor. All rights reserved.</span>
                  </td>
                </tr>
                <tr>
                  <td class="content-block powered-by">
                    <p style="margin: 8px 0 0 0; font-size: 12px;">
                      Questions? Contact us at <a href="mailto:support@themodernrealtor.com" class="text-link">support@themodernrealtor.com</a>
                    </p>
                  </td>
                </tr>
              </table>
            </div>
            
            <!-- END FOOTER -->
            
          </div>
        </td>
        <td>&nbsp;</td>
      </tr>
    </table>
  </body>
</html>`;

  const textBody = `Welcome back!

Hi there,

You requested to sign in to your Modern Realtor account.

To sign in, visit this link:
${url}

This link will expire in 24 hours for your security.

For your security:
- Only click this link if you requested to sign in
- This email was sent to: ${email}
- If you didn't request this, you can safely ignore this email

If you're having trouble with the link above, copy and paste this URL into your browser:
${url}

© 2024 The Modern Realtor. All rights reserved.
Questions? Contact us at support@themodernrealtor.com
`;

  try {
    await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: email,
      subject: `Sign in to The Modern Realtor`,
      html: htmlBody,
      text: textBody,
    });

    console.log(`Sign-in email sent successfully to ${email}`);
    return { success: true };
  } catch (error) {
    console.error("Error sending sign-in email:", error);
    throw error;
  }
};
