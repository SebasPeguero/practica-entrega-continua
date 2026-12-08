# Práctica: Entrega Continua con GitHub Actions, Docker Hub y Render

**Estudiante:** Sebastián Peguero  
**Matrícula:** 2025-1172  
**Materia:** Electiva II (DevOps)  
**Institución:** Instituto Tecnológico de Las Américas (ITLA)  

---

## 🔗 Enlaces del Proyecto (Ciclo Completo DevOps)

* **Repositorio GitHub:** [https://github.com/SebasPeguero/practica-entrega-continua](https://github.com/SebasPeguero/practica-entrega-continua)
* **Imagen en Docker Hub:** [https://hub.docker.com/r/sebaspeguero/hola-mundo-devops](https://hub.docker.com/r/sebaspeguero/hola-mundo-devops)
* **Aplicación en Producción (Render):** [https://hola-mundo-devops-latest-b9vq.onrender.com](https://hola-mundo-devops-latest-b9vq.onrender.com)

---

## 🎯 Objetivo de la Práctica
Automatizar el ciclo completo de **Integración Continua y Entrega Continua (CI/CD)** utilizando **GitHub Actions**:
1. Al realizar un `push` en la rama `main`, GitHub Actions construye automáticamente la imagen Docker desde el `Dockerfile`.
2. Sube la nueva imagen a **Docker Hub** (`sebaspeguero/hola-mundo-devops:latest` y tag del commit SHA) autenticándose con token seguro.
3. Dispara automáticamente el despliegue a producción en **Render.com** a través de su API REST oficial (`POST /v1/services/{serviceId}/deploys`).

---

## 📁 Estructura del Proyecto
```text
practica-entrega-continua/
├── .github/
│   └── workflows/
│       └── ci-cd.yml  # Pipeline de GitHub Actions (Docker Hub + Render)
├── server.js          # Aplicación web en Node.js + Express
├── package.json       # Definición de dependencias y scripts
├── Dockerfile         # Instrucciones de empaquetado del contenedor
├── .dockerignore      # Archivos excluidos del contexto de compilación
└── README.md          # Documentación del proyecto
```

---

## 🔐 Secrets Configurados en GitHub Actions
Para mantener la seguridad sin exponer credenciales en el código fuente, se configuraron los siguientes **Repository Secrets**:
* `DOCKERHUB_USERNAME`: Usuario de Docker Hub (`sebaspeguero`).
* `DOCKERHUB_TOKEN`: Personal Access Token (PAT) de Docker Hub.
* `RENDER_API_KEY`: API Key de Render.com para despliegues automáticos.
* `RENDER_SERVICE_ID`: Identificador del Web Service en Render.

---

## 🚀 Comandos de Ejecución Local

### 1. Construir y ejecutar localmente con Docker:
```bash
docker build -t sebaspeguero/hola-mundo-devops:latest .
docker run -d -p 3000:3000 --name hola-mundo sebaspeguero/hola-mundo-devops:latest
```
Acceder en el navegador a: `http://localhost:3000` (o verificar salud en `http://localhost:3000/health`).

### 2. Descargar la imagen publicada desde Docker Hub:
```bash
docker pull sebaspeguero/hola-mundo-devops:latest
docker run -d -p 3000:3000 sebaspeguero/hola-mundo-devops:latest
```
