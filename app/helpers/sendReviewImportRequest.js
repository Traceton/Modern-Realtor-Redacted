import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sendReviewImportRequest = async (
  agentEmail,
  agentName,
  realtorLink,
) => {
  const htmlBody = `<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>Review Import Request</title>
    <style media="all" type="text/css">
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
      padding: 32px 0;
      width: 600px;
    }
    
    .content {
      box-sizing: border-box;
      display: block;
      margin: 0 auto;
      max-width: 600px;
      padding: 0;
    }
    
    .main {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 16px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
    }
    
    .wrapper {
      box-sizing: border-box;
      padding: 32px;
    }
    
    .content-block {
      padding-bottom: 16px;
      padding-top: 0;
    }
    
    h1, h2, h3 {
      color: #0f172a;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
      margin-bottom: 16px;
    }
    
    h1 {
      font-size: 32px;
      font-weight: 800;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    p {
      color: #334155;
      font-size: 16px;
      font-weight: 400;
      margin: 0;
      margin-bottom: 16px;
      line-height: 1.6;
    }
    
    .info-box {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
      border: 1px solid rgba(59, 130, 246, 0.2);
      border-radius: 12px;
      padding: 20px;
      margin: 24px 0;
    }
    
    .info-label {
      color: #64748b;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 8px;
    }
    
    .info-value {
      color: #0f172a;
      font-size: 16px;
      font-weight: 600;
      word-break: break-all;
    }
    
    .link {
      color: #3b82f6;
      text-decoration: underline;
    }
    
    .footer {
      clear: both;
      padding-top: 24px;
      text-align: center;
      width: 100%;
    }
    
    .footer td,
    .footer p {
      color: #cbd5e1;
      font-size: 14px;
      text-align: center;
    }
    </style>
  </head>
  <body>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" class="body">
      <tr>
        <td>&nbsp;</td>
        <td class="container">
          <div class="content">
            <table role="presentation" class="main">
              <tr>
                <td class="wrapper">
                  <h1>Review Import Request</h1>
                  <p>A real estate agent has requested to import their Realtor.com reviews.</p>
                  
                  <div class="info-box">
                    <div style="margin-bottom: 20px;">
                      <div class="info-label">Agent Name</div>
                      <div class="info-value">${
                        agentName || "Not provided"
                      }</div>
                    </div>
                    <div style="margin-bottom: 20px;">
                      <div class="info-label">Agent Email</div>
                      <div class="info-value">${agentEmail}</div>
                    </div>
                    <div>
                      <div class="info-label">Realtor.com Profile Link</div>
                      <div class="info-value">
                        <a href="${realtorLink}" class="link" target="_blank">${realtorLink}</a>
                      </div>
                    </div>
                  </div>
                  
                  <p>Please review this request and process the review import accordingly.</p>
                </td>
              </tr>
            </table>
            
            <div class="footer">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="content-block">
                    <span>Modern Realtor - Account Management</span>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </td>
        <td>&nbsp;</td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    // Send to agent
    await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: agentEmail,
      subject: "Review Import Request Received",
      html: htmlBody,
    });

    // Send to support
    await transporter.sendMail({
      from: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      to: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
      subject: `Review Import Request - ${agentName || agentEmail}`,
      html: htmlBody,
    });

    return { success: true };
  } catch (error) {
    console.error("Error sending review import request emails:", error);
    return { success: false, error: error.message };
  }
};
