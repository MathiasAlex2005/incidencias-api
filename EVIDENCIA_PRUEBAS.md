# Evidencias funcionales — incidencias-api

## 1. Listado filtrado — 200 OK

```text
GET http://localhost:3000/api/incidencias?estado=abierta

HTTP/1.1 200 OK
[{"id":1,"codigo":"INC-001","titulo":"Falla de conexión de red","categoria":"red","prioridad":"alta","estado":"abierta","fechaRegistro":"2026-12-18T14:29:08.284Z"},{"id":3,"codigo":"INC-003","titulo":"Impresora no imprime","categoria":"hardware","prioridad":"media","estado":"abierta","fechaRegistro":"2026-12-18T14:29:18.749Z"}]
```

## 2. Creación exitosa — 201 Created

```text
POST http://localhost:3000/api/incidencias

HTTP/1.1 201 Created
{"id":4,"codigo":"INC-004","titulo":"Pantalla sin imagen","categoria":"hardware","prioridad":"alta","estado":"abierta","fechaRegistro":"2026-12-18T14:46:32.844Z"}
```

## 3. Error de validación — 400 Bad Request

```text
POST http://localhost:3000/api/incidencias

HTTP/1.1 400 Bad Request
{"error":"Solicitud inválida","detalle":["El campo titulo debe tener al menos 5 caracteres","La categoría debe ser: red, software o hardware","La prioridad debe ser: baja, media o alta"]}
```

## 4. Actualización exitosa — 200 OK

```text
PUT http://localhost:3000/api/incidencias/1

HTTP/1.1 200 OK
{"id":1,"codigo":"INC-001","titulo":"Falla de conexión de red","categoria":"red","prioridad":"alta","estado":"resuelta","fechaRegistro":"2026-12-18T14:29:08.284Z"}
```

Estas respuestas fueron obtenidas el 18 de diciembre de 2026.
