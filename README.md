# incidencias-api

API REST en memoria para gestionar incidencias de una mesa de ayuda TI.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```powershell
npm install
npm start
```

El servicio usa `PORT` si está definida; de lo contrario escucha en el puerto `3000`.

## Ejemplos con curl

```powershell
curl http://localhost:3000/api/health
curl "http://localhost:3000/api/incidencias?estado=abierta"
curl "http://localhost:3000/api/incidencias?categoria=software"
curl http://localhost:3000/api/incidencias/1

curl -X POST http://localhost:3000/api/incidencias `
  -H "Content-Type: application/json" `
  -d '{"titulo":"Impresora no imprime","categoria":"hardware","prioridad":"media"}'

curl -X PUT http://localhost:3000/api/incidencias/1 `
  -H "Content-Type: application/json" `
  -d '{"prioridad":"alta","estado":"resuelta"}'
```

## Respuestas de error

- `400` devuelve `error` y una lista `detalle` con las validaciones fallidas.
- `404` se usa para incidencias inexistentes y rutas no registradas.
