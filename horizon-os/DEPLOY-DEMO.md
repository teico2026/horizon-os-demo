# Horizon OS - Demo Online

Objetivo: subir una demo funcional, no definitiva, con un link compartible.

La demo necesita servidor porque la clave de OpenAI no debe quedar en el navegador.

## Opcion recomendada: Render

### 1. Subir el proyecto a GitHub

Crear un repositorio privado o publico y subir la carpeta del proyecto.

La app esta dentro de:

```text
horizon-os
```

### 2. Crear servicio en Render

1. Entrar a https://render.com
2. Crear cuenta o iniciar sesion.
3. Elegir `New`.
4. Elegir `Web Service`.
5. Conectar el repositorio de GitHub.
6. Configurar:

```text
Root Directory: horizon-os
Runtime: Node
Build Command: npm install
Start Command: npm start
```

### 3. Agregar variables secretas

En Render, ir a `Environment` y agregar:

```text
OPENAI_API_KEY = tu_api_key_real
OPENAI_MODEL = gpt-5.2
```

No pegar la API key en `app.js`, `index.html` ni en ningun archivo publico.

### 4. Deploy

Tocar `Deploy Web Service`.

Render va a entregar una URL parecida a:

```text
https://horizon-os-demo.onrender.com
```

### 5. Probar la demo

1. Abrir la URL de Render.
2. Ir a `Atlas Console`.
3. Elegir `Agente Comercial / SDR`.
4. Elegir `Caso 001 - Insumos Medicos`.
5. Tocar `Generar pedido de Atlas`.
6. Tocar `Ejecutar agente real`.
7. Revisar la respuesta.
8. Tocar `Guardar respuesta en ledger`.

## Checklist de demo exitosa

- La plataforma abre desde un link.
- La pantalla muestra `API activa`.
- Atlas puede pedirle trabajo al SDR.
- El SDR responde usando IA real.
- La respuesta se puede guardar en el ledger.
- No se expone la API key en el navegador.

## Nota

Esta version usa almacenamiento local del navegador. Para una demo esta bien.
Para una version multiusuario real, el siguiente paso es agregar base de datos, login y permisos.
