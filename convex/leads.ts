import { mutation, query, internalAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";

export const submit = mutation({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    phone: v.string(),
    email: v.string(),
    address: v.optional(v.string()),
    serviceType: v.optional(v.string()),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const leadId = await ctx.db.insert("leads", {
      ...args,
      source: "website",
      createdAt: Date.now(),
    });

    // Schedule email notification
    await ctx.scheduler.runAfter(0, internal.leads.sendLeadEmail, {
      firstName: args.firstName,
      lastName: args.lastName,
      phone: args.phone,
      email: args.email,
      address: args.address,
      serviceType: args.serviceType,
      message: args.message,
    });

    return leadId;
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("leads").order("desc").take(100);
  },
});

export const sendLeadEmail = internalAction({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    phone: v.string(),
    email: v.string(),
    address: v.optional(v.string()),
    serviceType: v.optional(v.string()),
    message: v.optional(v.string()),
  },
  handler: async (_ctx, args) => {
    const RESEND_API_KEY = "re_UnifrcEq_7reLrNzSog6TU9Ty348iLrDY";
    const TO_EMAIL = "t4fence@gmail.com";

    const now = new Date();
    const dateStr = now.toLocaleString("en-US", {
      timeZone: "America/Boise",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    // Build Google Maps and Earth links
    let mapsLink = "";
    let earthLink = "";
    let addressSection = "";
    if (args.address) {
      const encoded = encodeURIComponent(args.address);
      mapsLink = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
      earthLink = `https://earth.google.com/web/search/${encoded}`;
      addressSection = `
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb; width: 140px;">Project Address</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">
            ${args.address}<br/>
            <a href="${mapsLink}" style="color: #2d4494; text-decoration: underline; margin-right: 15px;">📍 View on Google Maps</a>
            <a href="${earthLink}" style="color: #2d4494; text-decoration: underline;">🌍 View on Google Earth</a>
          </td>
        </tr>`;
    }

    const serviceLabel = args.serviceType || "Not specified";

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
    
    <!-- Header -->
    <div style="background: #1B2A5B; padding: 25px 30px; text-align: center;">
      <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700;">🔔 New Lead from T4 Fence Website</h1>
      <p style="margin: 8px 0 0; color: #94a3b8; font-size: 13px;">${dateStr} (MT)</p>
    </div>

    <!-- Lead Details -->
    <div style="padding: 25px 30px;">
      <h2 style="margin: 0 0 15px; color: #1B2A5B; font-size: 16px; border-bottom: 2px solid #1B2A5B; padding-bottom: 8px;">📋 Lead Details</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb; width: 140px;">Name</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">${args.firstName} ${args.lastName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb;">Phone</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">
            <a href="tel:${args.phone}" style="color: #2d4494; text-decoration: underline;">${args.phone}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb;">Email</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">
            <a href="mailto:${args.email}" style="color: #2d4494; text-decoration: underline;">${args.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb;">Service Type</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">${serviceLabel}</td>
        </tr>
        ${addressSection}
        ${args.message ? `
        <tr>
          <td style="padding: 10px 15px; font-weight: bold; color: #1B2A5B; border-bottom: 1px solid #e5e7eb;">Message</td>
          <td style="padding: 10px 15px; border-bottom: 1px solid #e5e7eb;">${args.message}</td>
        </tr>` : ""}
      </table>
    </div>

    <!-- Footer -->
    <div style="background: #f8fafc; padding: 15px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: #94a3b8; font-size: 12px;">T4 Fence Co. • Nampa, ID • Serving the Treasure Valley</p>
    </div>
  </div>
</body>
</html>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "T4 Fence Leads <contact@garnerfinancialpartners.com>",
        to: [TO_EMAIL],
        subject: `🔔 New Lead: ${args.firstName} ${args.lastName}${args.serviceType ? ` — ${args.serviceType}` : ""}`,
        html,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Failed to send lead email:", error);
    } else {
      console.log("Lead email sent to", TO_EMAIL);
    }
  },
});
