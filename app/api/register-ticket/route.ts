import { type NextRequest, NextResponse } from "next/server"

// Generate a unique ticket ID
function generateTicketId(): string {
  return "TICKET-" + Math.random().toString(36).substr(2, 9).toUpperCase()
}

function generateTicketHTML(
  name: string,
  ticketId: string,
  eventTheme: string,
  eventDate: string,
  eventTime: string,
  eventVenue: string,
): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .header {
            background: linear-gradient(135deg, #8B5A3C 0%, #A0644E 100%);
            color: white;
            padding: 40px 20px;
            text-align: center;
          }
          .header h1 {
            margin: 0;
            font-size: 32px;
            font-weight: bold;
          }
          .content {
            padding: 40px 20px;
          }
          .greeting {
            font-size: 18px;
            color: #333;
            margin-bottom: 20px;
          }
          .invitation {
            background-color: #f0f8ff;
            border-left: 4px solid #8B5A3C;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .event-details {
            background-color: #f9f9f9;
            border: 2px solid #8B5A3C;
            border-radius: 8px;
            padding: 25px;
            margin: 25px 0;
          }
          .event-detail-row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #e0e0e0;
          }
          .event-detail-row:last-child {
            border-bottom: none;
          }
          .detail-label {
            font-weight: 600;
            color: #666;
            font-size: 14px;
          }
          .detail-value {
            color: #333;
            font-weight: 500;
          }
          .ticket-box {
            background-color: #f9f9f9;
            border: 3px dashed #8B5A3C;
            border-radius: 8px;
            padding: 30px;
            text-align: center;
            margin: 30px 0;
          }
          .ticket-label {
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
          }
          .ticket-id {
            font-size: 28px;
            font-weight: bold;
            color: #8B5A3C;
            font-family: 'Courier New', monospace;
            letter-spacing: 2px;
          }
          .attendee-info {
            background-color: #f0f0f0;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #ddd;
          }
          .info-row:last-child {
            border-bottom: none;
          }
          .info-label {
            font-weight: 600;
            color: #666;
          }
          .info-value {
            color: #333;
          }
          .footer {
            background-color: #f5f5f5;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #666;
            border-top: 1px solid #ddd;
          }
          .cta-button {
            display: inline-block;
            background-color: #8B5A3C;
            color: white;
            padding: 12px 30px;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 600;
            margin-top: 20px;
          }
          /* Added watermark styles */
          .watermark {
            text-align: center;
            padding: 20px;
            border-top: 1px solid #e0e0e0;
            background-color: #fafafa;
          }
          .watermark-content {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }
          .watermark-icon {
            width: 24px;
            height: 24px;
          }
          .watermark-text {
            font-size: 12px;
            color: #999;
          }
          .watermark-link {
            color: #0066cc;
            text-decoration: none;
          }
          .watermark-link:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎫 Your Event Ticket</h1>
          </div>
          
          <div class="content">
            <p class="greeting">Hello <strong>${name}</strong>,</p>
            
            <div class="invitation">
              <p style="margin: 0; font-size: 16px; color: #333;"><strong>You're invited to:</strong></p>
              <p style="margin: 10px 0 0 0; font-size: 20px; color: #8B5A3C; font-weight: bold;">${eventTheme}</p>
            </div>
            
            <p style="color: #666; font-size: 15px;">We're excited to have you join us! Here are the event details:</p>
            
            <div class="event-details">
              <div class="event-detail-row">
                <span class="detail-label">📅 Date:</span>
                <span class="detail-value">${new Date(
                  eventDate
                ).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
              </div>
              <div class="event-detail-row">
                <span class="detail-label">🕐 Time:</span>
                <span class="detail-value">${eventTime}</span>
              </div>
              <div class="event-detail-row">
                <span class="detail-label">📍 Venue:</span>
                <span class="detail-value">${eventVenue}</span>
              </div>
            </div>
            
            <p style="color: #666; font-size: 15px; margin-top: 20px;">Your unique ticket ID is below. Please save this email and bring your ticket to the event:</p>
            
            <div class="ticket-box">
              <div class="ticket-label">Your Ticket ID</div>
              <div class="ticket-id">${ticketId}</div>
            </div>
            
            <div class="attendee-info">
              <div class="info-row">
                <span class="info-label">Attendee Name:</span>
                <span class="info-value">${name}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Registration Date:</span>
                <span class="info-value">${new Date().toLocaleDateString()}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Status:</span>
                <span class="info-value" style="color: #22c55e; font-weight: 600;">✓ Confirmed</span>
              </div>
            </div>
            
            <p style="color: #666; font-size: 14px; margin-top: 20px;">
              <strong>Important:</strong> Please bring this ticket (or a screenshot) to the event. Your ticket ID is unique and required for entry.
            </p>
          </div>
          
          <div class="footer">
            <p>If you have any questions, please contact us.</p>
            <p style="margin-top: 10px; color: #999;">© 2025 Event Registration. All rights reserved.</p>

            <div class="watermark-content">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PTA%20icon-lp6Mx4h9LsGikcmYYR2gWScjTNsscz.png" alt="Patrick The Assistant" class="watermark-icon">
                <span class="watermark-text"> Made by <a href="https://patricktheassistant.com/" class="watermark-link">patricktheassistant</a></span>
              </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

async function sendEmailWithFallback(
  to: string,
  subject: string,
  html: string,
  resendApiKey: string,
  primarySender: string,
  fallbackSender: string,
): Promise<boolean> {
  // Try with primary sender first
  let response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${resendApiKey}`,
    },
    body: JSON.stringify({
      from: primarySender,
      to,
      subject,
      html,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json()

    if (response.status === 403 && errorData.message?.includes("domain is not verified")) {
      console.log(`[v0] Domain not verified, falling back to ${fallbackSender}`)

      response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fallbackSender,
          to,
          subject,
          html,
        }),
      })

      if (!response.ok) {
        const fallbackError = await response.json()
        console.error("[v0] Failed to send email (fallback):", fallbackError)
        return false
      }
    } else {
      console.error("[v0] Failed to send email:", errorData)
      return false
    }
  }

  return true
}

async function sendTicketEmail(
  attendeeEmail: string | undefined,
  name: string,
  ticketId: string,
  eventTheme: string,
  eventDate: string,
  eventTime: string,
  eventVenue: string,
): Promise<boolean> {
  const resendApiKey = process.env.RESEND_API_KEY
  const adminEmail = "patricknwaduba@outlook.com"
  const primarySender = "email@patricktheassistant.com"
  const fallbackSender = "onboarding@resend.dev"

  // If Resend is not configured, log a message (for demo purposes)
  if (!resendApiKey) {
    console.log("[DEMO] Email would be sent to attendee:", attendeeEmail || "No email provided")
    console.log("[DEMO] Email would be sent to admin:", adminEmail)
    console.log("[DEMO] Attendee name:", name)
    console.log("[DEMO] Ticket ID:", ticketId)
    return true
  }

  try {
    const htmlContent = generateTicketHTML(name, ticketId, eventTheme, eventDate, eventTime, eventVenue)

    let ticketEmailSent = false

    if (attendeeEmail) {
      const success = await sendEmailWithFallback(
        attendeeEmail,
        `Your Ticket for ${eventTheme} - ${ticketId}`,
        htmlContent,
        resendApiKey,
        primarySender,
        fallbackSender,
      )

      if (!success) {
        return false
      }

      ticketEmailSent = true
      console.log("[v0] Ticket email sent successfully")
    } else {
      ticketEmailSent = true
      console.log("[v0] No attendee email provided - skipping attendee email")
    }

    const adminSuccess = await sendEmailWithFallback(
      adminEmail,
      `New Registration - ${name} (${ticketId})`,
      `
        <h2>New Ticket Registration</h2>
        <p><strong>Event:</strong> ${eventTheme}</p>
        <p><strong>Attendee Name:</strong> ${name}</p>
        <p><strong>Attendee Email:</strong> ${attendeeEmail || "Not provided"}</p>
        <p><strong>Ticket ID:</strong> ${ticketId}</p>
        <p><strong>Registration Date:</strong> ${new Date().toLocaleString()}</p>
        <hr>
        <h3>Event Details</h3>
        <p><strong>Date:</strong> ${eventDate}</p>
        <p><strong>Time:</strong> ${eventTime}</p>
        <p><strong>Venue:</strong> ${eventVenue}</p>
      `,
      resendApiKey,
      primarySender,
      fallbackSender,
    )

    if (!adminSuccess) {
      return false
    }

    console.log("[v0] Admin notification sent successfully")
    return ticketEmailSent
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email } = await request.json()

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 })
    }

    const eventTheme = process.env.EVENT_THEME || "Our Amazing Event"
    const eventDate = process.env.EVENT_DATE || "2025-12-31"
    const eventTime = process.env.EVENT_TIME || "18:00"
    const eventVenue = process.env.EVENT_VENUE || "Event Venue"

    // Generate ticket ID
    const ticketId = generateTicketId()

    // Send emails with ticket
    const emailSent = await sendTicketEmail(email, name, ticketId, eventTheme, eventDate, eventTime, eventVenue)

    if (!emailSent) {
      return NextResponse.json({ error: "Failed to send ticket email" }, { status: 500 })
    }

    return NextResponse.json(
      {
        success: true,
        message: "Ticket registered and email sent",
        ticketId,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error in register-ticket:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
