# Skycast - Sistema de clima y diferencia horaria

Proyecto web con frontend React y backend Node/Express para seleccionar un país y comparar su hora y temperatura actual contra Nicaragua.

## Arquitectura

- Frontend React/Vite: interfaz de selección y visualización comparativa.
- API Gateway Express: expone rutas REST y documentación Swagger.
- Servicio de clima: consulta OpenWeather por latitud y longitud.
- Servicio de tiempo: calcula hora local y diferencia horaria con `Intl.DateTimeFormat`.
- Capa de datos: consulta SQL Server a la tabla `Paises`.

## Requisitos funcionales cubiertos

- Selección de país desde una lista proveniente del backend.
- Hora local y temperatura del país seleccionado.
- Hora local y temperatura de Nicaragua.
- Diferencia horaria entre el país seleccionado y Nicaragua.
- APIs REST documentadas en Swagger.

## Variables de entorno del backend

Crear un archivo `.env` en `Msave-main`:

```env
WEATHER_API_KEY=tu_api_key_de_openweathermap
SQLSERVER_CONNECTION_STRING=Driver={SQL Server};Server=localhost\SQLEXPRESS;Database=ProyectoClimaHora;Trusted_Connection=yes;
```

La tabla `Paises` debe incluir al menos estos campos:

```sql
id INT PRIMARY KEY,
nombre NVARCHAR(100),
capital NVARCHAR(100),
latitud FLOAT,
longitud FLOAT,
zona_horaria NVARCHAR(100)
```

Nicaragua debe existir en la tabla con zona horaria `America/Managua`.

## Ejecución

Backend:

```bash
cd Msave-main
npm install
npm run dev
```

Frontend:

```bash
cd kycast-frontend-MSave-main
npm install
npm run dev
```

Abrir el frontend en `http://localhost:5173` y Swagger en `http://localhost:3001/api-docs`.

## Endpoints principales

- `GET /api/clima/list`
- `GET /api/clima/:id`
- `GET /api/tiempo/:id`
- `GET /api/comparacion/nicaragua/:id`
