import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          width: 1200px;
          height: 630px;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: white;
          padding: 60px;
        }
        .logo {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 56px;
          font-weight: bold;
          margin-bottom: 50px;
          box-shadow: 0 20px 60px rgba(6, 182, 212, 0.4);
        }
        h1 {
          font-size: 72px;
          font-weight: 800;
          text-align: center;
          line-height: 1.2;
          margin-bottom: 40px;
          letter-spacing: -0.02em;
        }
        .highlight {
          color: #06b6d4;
          font-size: 56px;
          font-weight: 700;
          margin-bottom: 30px;
          text-align: center;
        }
        .description {
          font-size: 28px;
          text-align: center;
          color: #cbd5e1;
          line-height: 1.5;
          max-width: 1000px;
        }
      </style>
    </head>
    <body>
      <div class="logo">NL</div>
      <h1>Crea una app web para tu empresa</h1>
      <div class="highlight">Incrementa tu ganancia en un 100% más</div>
      <div class="description">Creamos aplicaciones web en tiempo récord con tarifas accesibles. Trabajamos con empresas de distintas ciudades al rededor de todo Uruguay.</div>
    </body>
    </html>
  `;

  return new Response(html, {
    headers: {
      ...corsHeaders,
      "Content-Type": "text/html; charset=utf-8",
    },
  });
});