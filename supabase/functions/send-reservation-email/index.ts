import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

serve(async (req) => {
  try {
    const body = await req.json();

    const {
      studentEmail,
      studentName,
      day,
      time,
      place,
      instructor,
    } = body;

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: studentEmail,
      subject: "Potvrzení rezervace jízdy",
      html: `
        <h2>Rezervace potvrzena</h2>

        <p>Ahoj ${studentName},</p>

        <p>tvá jízda byla úspěšně rezervována.</p>

        <ul>
          <li><strong>Den:</strong> ${day}</li>
          <li><strong>Čas:</strong> ${time}</li>
          <li><strong>Místo:</strong> ${place}</li>
          <li><strong>Instruktor:</strong> ${instructor}</li>
        </ul>

        <p>Vaše Autoškola</p>
      `,
    });

    return new Response(
      JSON.stringify({ success: true }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
});