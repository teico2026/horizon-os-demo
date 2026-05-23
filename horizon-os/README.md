# Horizon OS v0.1

Primera version web de Horizon OS con agentes ejecutables via OpenAI Responses API.

## Ejecutar localmente

Desde la carpeta `horizon-os`:

```bash
OPENAI_API_KEY="tu_api_key" node server.mjs
```

Luego abrir:

```text
http://127.0.0.1:4173
```

Modelo por defecto:

```text
gpt-5.2
```

Para cambiarlo:

```bash
OPENAI_MODEL="gpt-5.2" OPENAI_API_KEY="tu_api_key" node server.mjs
```

## Como usar el agente SDR real

1. Entrar a `Atlas Console`.
2. Elegir `Agente Comercial / SDR`.
3. Elegir `Caso 001 - Insumos Medicos`.
4. Escribir el pedido de Atlas.
5. Tocar `Generar pedido de Atlas`.
6. Tocar `Ejecutar agente real`.
7. Revisar la respuesta.
8. Tocar `Guardar respuesta en ledger`.

## Seguridad

La API key se usa solo en `server.mjs`.
No debe pegarse en el navegador ni guardarse en `app.js`.
