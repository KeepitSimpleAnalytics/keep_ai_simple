/**
 * Cloudflare Pages Function to accept contact form submissions
 * and store them in a D1 database bound as CONTACTS_DB.
 *
 * Endpoint: POST /api/contact
 * Request JSON: { name: string, email: string, message: string }
 * Response JSON: { ok: true } on success, { ok: false, error } on failure.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const data = await request.json();
    const name = (data.name || "").trim();
    const email = (data.email || "").trim();
    const message = (data.message || "").trim();

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ ok: false, error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const createdAt = new Date().toISOString();

    await env.CONTACTS_DB
      .prepare(
        "INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, ?)"
      )
      .bind(name, email, message, createdAt)
      .run();

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return new Response(
      JSON.stringify({ ok: false, error: "Server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
