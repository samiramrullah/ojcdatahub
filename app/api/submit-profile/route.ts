
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const LIMITS = {
  organization: 150,
  contactName: 100,
  email: 254,
  industry: 150,
  country: 100,
  categories: 1000,
  volume: 100,
  period: 100,
  language: 100,
  platforms: 1000,
  context: 3000,
  rights: 300,
};

const asText = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return map[char];
  });

const getList = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
};

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json(
        { success: false, message: "Invalid request." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const organization = asText(data.organization);
    const contactName = asText(data.contactName);
    const email = asText(data.email);
    const industry = asText(data.industry);
    const country = asText(data.country);

    const categories = getList(data.categories);
    const volume = asText(data.volume);
    const period = asText(data.period);
    const language = asText(data.language);

    const platforms = getList(data.platforms);
    const context = asText(data.additionalContext);

    const rights = data.rightsPrivacy as
      | Record<string, unknown>
      | undefined;

    const recordControl = asText(rights?.recordControl);
    const identifyingDetails = asText(rights?.identifyingDetails);
    const detailsRemoval = asText(rights?.detailsRemoval);

    if (
      !organization ||
      !contactName ||
      !email ||
      !industry ||
      !country
    ) {
      return Response.json(
        { success: false, message: "Organization and contact details are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
      return Response.json(
        { success: false, message: "Invalid contact email address." },
        { status: 400 }
      );
    }

    const fields: Record<string, string> = {
      organization,
      contactName,
      email,
      industry,
      country,
      categories: categories.join(", "),
      volume,
      period,
      language,
      platforms: platforms.join(", "),
      context,
      recordControl,
      identifyingDetails,
      detailsRemoval,
    };

    for (const [key, value] of Object.entries(fields)) {
      const limit = LIMITS[key as keyof typeof LIMITS];

      if (limit && value.length > limit) {
        return Response.json(
          { success: false, message: `The ${key} field is too long.` },
          { status: 400 }
        );
      }
    }

    if (!process.env.RESEND_API_KEY || !process.env.PROFILE_EMAIL_TO || !process.env.RESEND_FROM_EMAIL) {
      return Response.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const row = (label: string, value: string) => `
      <tr>
        <td style="padding:10px;border-bottom:1px solid #e5e7eb;font-weight:600;width:220px;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
          ${escapeHtml(value || "Not provided")}
        </td>
      </tr>
    `;

    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.PROFILE_EMAIL_TO,
      replyTo: email,
      subject: `New Strata Data Profile — ${organization}`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#193f34;max-width:700px;margin:auto;">
          <h2>New Data Profile Submission</h2>
          <p>A contributor has submitted a data licensing profile.</p>

          <h3>Organization details</h3>
          <table style="width:100%;border-collapse:collapse;">
            ${row("Organization", organization)}
            ${row("Contact name", contactName)}
            ${row("Work email", email)}
            ${row("Industry", industry)}
            ${row("Country or region", country)}
          </table>

          <h3 style="margin-top:28px;">Data overview</h3>
          <table style="width:100%;border-collapse:collapse;">
            ${row("Record categories", categories.join(", "))}
            ${row("Approximate volume", volume)}
            ${row("Period covered", period)}
            ${row("Main language", language)}
          </table>

          <h3 style="margin-top:28px;">Tools and sources</h3>
          <table style="width:100%;border-collapse:collapse;">
            ${row("Platforms", platforms.join(", "))}
            ${row("Additional context", context)}
          </table>

          <h3 style="margin-top:28px;">Rights and privacy</h3>
          <table style="width:100%;border-collapse:collapse;">
            ${row("Who controls the records?", recordControl)}
            ${row("Identifying details", identifyingDetails)}
            ${row("Can details be removed?", detailsRemoval)}
          </table>

          <p style="margin-top:30px;color:#68776e;font-size:12px;">
            Submitted through the Strata contributor profile.
          </p>
        </div>
      `,
      text: `
New Strata Data Profile

ORGANIZATION
Organization: ${organization}
Contact: ${contactName}
Email: ${email}
Industry: ${industry}
Country: ${country}

DATA OVERVIEW
Categories: ${categories.join(", ")}
Volume: ${volume}
Period: ${period}
Language: ${language}

TOOLS AND SOURCES
Platforms: ${platforms.join(", ")}
Additional context: ${context}

RIGHTS AND PRIVACY
Record control: ${recordControl}
Identifying details: ${identifyingDetails}
Details removal: ${detailsRemoval}
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        { success: false, message: "Failed to send profile email." },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Profile submitted successfully.",
    });
  } catch (error) {
    console.error("Profile submission error:", error);

    return Response.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
