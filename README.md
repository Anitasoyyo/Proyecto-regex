# Proyecto de Validación con Regex

## Vista Previa del Proyecto

![Screenshot del Proyecto](public/images/Screenshot%202025-10-02%20123041.png)

## Propósito del Proyecto

Proyecto creado como práctica de validación con expresiones regulares.

Este es un proyecto diseñado para aprender y practicar:

- **Expresiones regulares (Regex)** para validación de datos
- **Validación de formularios** en tiempo real (frontend)
- **Validación del lado del servidor** (backend con Express)
- **Comunicación cliente-servidor** con fetch API
- **Manejo de peticiones POST** en Node.js

> **Nota importante**: Este proyecto NO es un sistema de registro real. Los datos no se guardan en ninguna base de datos y se pierden al cerrar el servidor.

---

### Pasos para ejecutar el proyecto:

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Ejecutar el servidor**

   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

---

## Estructura del Proyecto

```
proyecto-regex/
├── server.js           # Servidor Express
├── package.json        # Configuración y dependencias del proyecto
└── public/             # Archivos estáticos (frontend)
    └── index.html      # Formulario con validación en tiempo real
```

---

## Expresiones Regulares Utilizadas

### 1. Validación de Nombre

```javascript
/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/;
```

- **Permite**: Solo letras (incluye acentos y ñ) y espacios
- **No permite**: Números, caracteres especiales

### 2. Validación de Email

```javascript
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

- **Permite**: Formato estándar de email (usuario@dominio.extension)
- **Verifica**: Presencia de @ y punto (.)

### 3. Validación de Contraseña

```javascript
/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
```

- **Requiere**:
  - Mínimo 8 caracteres
  - Al menos una letra (mayúscula o minúscula)
  - Al menos un número
- **No permite**: Caracteres especiales (para simplificar el ejemplo)

---

## Características Implementadas

### Frontend (index.html)

- Diseño moderno y responsivo
- Validación visual en tiempo real (colores verde/rojo)
- Mensajes de error específicos por campo
- Requisitos de contraseña visibles
- Feedback inmediato al enviar el formulario

### Backend (server.js)

- Aunque el proyecto es una demo, el backend simula un entorno real con:
- Validación doble en el servidor (seguridad)
- Manejo de peticiones POST
- Respuestas JSON con estado de éxito/error
- Servidor Express configurado en puerto 3000

---

## Pruebas de Validación

### Casos de prueba para el nombre:

- **Válido**: "Juan Pérez", "María García"
- **Inválido**: "Juan123", "María@", "Pedro-Luis"

### Casos de prueba para el email:

- **Válido**: "usuario@email.com", "test@dominio.es"
- **Inválido**: "usuarioemail.com", "@email.com", "usuario@"

### Casos de prueba para la contraseña:

- **Válido**: "password123", "MiClave2024"
- **Inválido**: "contra", "contraseña" (sin números), "12345678" (sin letras)

---

## IMPORTANTE tener en cuenta las limitaciones del proyecto:

- **No guarda datos** en ninguna base de datos
- **No encripta contraseñas**
- **No tiene autenticación** real de usuarios
- **No verifica emails** únicos o existentes
- **Los datos se pierden** al cerrar el servidor

---

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución de JavaScript
- **Express.js** - Framework web para Node.js
- **Vanilla JavaScript** - Para validación frontend
- **HTML5 & CSS3** - Estructura y diseño
- **Regex** - Validación de datos

---
