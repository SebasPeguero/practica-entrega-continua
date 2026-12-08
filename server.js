const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Práctica Entrega Continua - Docker Hub</title>
  <style>
    :root {
      --bg: #0f172a;
      --card: #1e293b;
      --border: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --primary: #38bdf8;
      --accent: #22c55e;
      --docker: #0db7ed;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    body {
      background-color: var(--bg);
      color: var(--text);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      max-width: 600px;
      width: 100%;
      padding: 32px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      background: rgba(13, 183, 237, 0.15);
      color: var(--docker);
      border: 1px solid rgba(13, 183, 237, 0.3);
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 2rem;
      color: var(--text);
      margin-bottom: 8px;
    }
    p.subtitle {
      color: var(--muted);
      font-size: 1.05rem;
      margin-bottom: 24px;
      line-height: 1.5;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 24px;
    }
    .info-box {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
    }
    .info-label {
      color: var(--muted);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }
    .info-value {
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text);
    }
    .status-box {
      background: rgba(34, 197, 94, 0.1);
      border: 1px solid rgba(34, 197, 94, 0.3);
      border-radius: 10px;
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
    }
    .status-dot {
      width: 12px;
      height: 12px;
      background: var(--accent);
      border-radius: 50%;
      box-shadow: 0 0 10px var(--accent);
    }
    .status-text {
      color: #bbf7d0;
      font-size: 0.95rem;
      font-weight: 500;
    }
    .footer {
      border-top: 1px solid var(--border);
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
      color: var(--muted);
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">🐳 CI/CD: GitHub Actions ➔ Docker Hub ➔ Render</div>
    <h1>¡Hola Mundo! 👋</h1>
    <p class="subtitle">Aplicación web desplegada automáticamente a producción mediante GitHub Actions, Docker Hub y Render.com.</p>

    <div class="status-box">
      <div class="status-dot"></div>
      <div class="status-text">Pipeline CI/CD activo · Desplegado automáticamente en Render</div>
    </div>

    <div class="info-grid">
      <div class="info-box">
        <div class="info-label">Estudiante</div>
        <div class="info-value">Sebastián Peguero</div>
      </div>
      <div class="info-box">
        <div class="info-label">Matrícula</div>
        <div class="info-value">2025-1172</div>
      </div>
      <div class="info-box">
        <div class="info-label">Materia</div>
        <div class="info-value">Electiva II (DevOps)</div>
      </div>
      <div class="info-box">
        <div class="info-label">Institución</div>
        <div class="info-value">ITLA</div>
      </div>
      <div class="info-box">
        <div class="info-label">Tecnología</div>
        <div class="info-value">Node.js + Express</div>
      </div>
      <div class="info-box">
        <div class="info-label">Docker Hub Tag</div>
        <div class="info-value">sebaspeguero/hola-mundo-devops:latest</div>
      </div>
    </div>

    <div class="footer">
      <span>Ciclo Completo de DevOps · CI/CD v2.0</span>
      <span>Fecha: 2026</span>
    </div>
  </div>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    version: '2.0.0',
    pipeline: 'GitHub Actions -> Docker Hub -> Render',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    app: 'hola-mundo-devops',
    student: 'Sebastián Peguero',
    matricula: '2025-1172'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor Hola Mundo iniciado en http://0.0.0.0:${PORT}`);
});
