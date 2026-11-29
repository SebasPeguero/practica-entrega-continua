# Práctica: Entrega Continua con Docker Hub

**Estudiante:** Sebastián Peguero  
**Matrícula:** 2025-1172  
**Materia:** Electiva II (DevOps)  
**Institución:** Instituto Tecnológico de Las Américas (ITLA)  
**Repositorio en Docker Hub:** [sebaspeguero/hola-mundo-devops](https://hub.docker.com/r/sebaspeguero/hola-mundo-devops)  

---

## 🎯 Objetivo de la Práctica
Completar el ciclo de DevOps aplicando los principios de **Entrega Continua (Continuous Delivery)**:
1. Desarrollar una aplicación web Hola Mundo.
2. Contenerizar la aplicación mediante un archivo `Dockerfile`.
3. Construir la imagen de Docker localmente.
4. Publicar la imagen del contenedor en el registro público oficial de **Docker Hub**.

---

## 📁 Estructura del Proyecto
```text
practica-entrega-continua/
├── server.js          # Aplicación web en Node.js + Express
├── package.json       # Definición de dependencias y scripts
├── Dockerfile         # Instrucciones de empaquetado del contenedor
├── .dockerignore      # Archivos excluidos del contexto de compilación
└── README.md          # Documentación del proyecto
```

---

## 🚀 Comandos de Ejecución

### 1. Construir la imagen de Docker localmente:
```bash
docker build -t sebaspeguero/hola-mundo-devops:latest .
```

### 2. Probar el contenedor localmente:
```bash
docker run -d -p 3000:3000 --name test-hola-mundo sebaspeguero/hola-mundo-devops:latest
```
Acceder a la aplicación desde el navegador en: `http://localhost:3000`

### 3. Autenticarse en Docker Hub:
```bash
docker login -u sebaspeguero
```

### 4. Subir la imagen a Docker Hub:
```bash
docker push sebaspeguero/hola-mundo-devops:latest
```

### 5. Descargar y probar la imagen pública desde cualquier máquina:
```bash
docker pull sebaspeguero/hola-mundo-devops:latest
docker run -d -p 3000:3000 sebaspeguero/hola-mundo-devops:latest
```

---

## 🔗 Enlace de Entrega en Docker Hub
👉 **https://hub.docker.com/r/sebaspeguero/hola-mundo-devops**
