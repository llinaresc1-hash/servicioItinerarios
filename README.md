# Sistema de Itinerarios

Proyecto basado en arquitectura de microservicios desarrollado con Flask, MySQL y JavaScript.

---

# Tecnologías utilizadas

- Python
- Flask
- MySQL
- HTML
- CSS
- JavaScript
- Plotly
- Swagger
- Docker
# SkyRoute Enterprise

## Descripción del Proyecto

SkyRoute Enterprise es un sistema inteligente de itinerarios aéreos desarrollado bajo arquitectura de microservicios. La plataforma permite consultar aeropuertos colombianos, visualizar rutas geográficas en mapas interactivos y gestionar itinerarios mediante servicios desacoplados conectados a una base de datos MySQL.

El sistema fue diseñado siguiendo principios de arquitectura empresarial, separación de responsabilidades y escalabilidad, utilizando tecnologías modernas tanto en frontend como backend.

---

# Arquitectura Utilizada

El proyecto implementa una arquitectura basada en microservicios.

La solución se divide en tres componentes principales:

## Frontend Web

Encargado de la interfaz gráfica del sistema.

### Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Leaflet.js

### Responsabilidades

- Visualización del mapa interactivo
- Gestión visual de rutas
- Interacción con APIs REST
- Dashboard empresarial
- Experiencia de usuario

---

## Airport Service

Microservicio encargado de gestionar la información de aeropuertos.

### Tecnologías utilizadas

- Python
- Flask

### Responsabilidades

- Consulta de aeropuertos
- Gestión de datos geográficos
- Entrega de información aérea mediante API REST

### Puerto utilizado

```bash
5000
```

---

## Itinerary Service

Microservicio encargado de la administración de itinerarios.

### Tecnologías utilizadas

- Python
- Flask
- PyMySQL
- MySQL

### Responsabilidades

- Crear itinerarios
- Consultar itinerarios
- Eliminar itinerarios
- Persistencia de datos

### Puerto utilizado

```bash
5001
```

---

# Diagrama de Componentes

```text
                    ┌─────────────────────┐
                    │     Frontend Web    │
                    │ HTML/CSS/JavaScript │
                    └──────────┬──────────┘
                               │
              ┌────────────────┴────────────────┐
              │                                 │
              ▼                                 ▼
┌─────────────────────────┐      ┌─────────────────────────┐
│     Airport Service     │      │    Itinerary Service    │
│        Flask API        │      │        Flask API        │
└────────────┬────────────┘      └────────────┬────────────┘
             │                                │
             ▼                                ▼
      Datos Aeropuertos                Base de Datos MySQL
```

---

# Diagrama de Clases

```text
+------------------+
|   Aeropuerto     |
+------------------+
| codigo           |
| nombre           |
| ciudad           |
| latitud          |
| longitud         |
+------------------+

+------------------+
|   Itinerario     |
+------------------+
| id               |
| origen           |
| destino          |
| fecha            |
+------------------+
```

---

# Diagrama Relacional

```text
+----------------------+
|      itinerarios     |
+----------------------+
| id INT PK AI         |
| origen VARCHAR(100)  |
| destino VARCHAR(100) |
| fecha DATE           |
+----------------------+
```

---

# Explicación del Patrón Adapter Implementado

El sistema implementa el patrón de diseño Adapter para adaptar múltiples formatos de entrada ingresados por el usuario.

El problema identificado consistía en que los usuarios podían buscar un mismo aeropuerto de diferentes formas, por ejemplo:

- Bogotá
- bogota
- BOG
- El Dorado

Todas representan el mismo aeropuerto, pero el sistema necesitaba manejar dichas entradas de forma uniforme.

Para solucionar esto, se implementó un adaptador mediante un sistema de alias y normalización de texto.

## Ejemplo

```javascript
aliases["bogota"] = "BOG"
aliases["bogotá"] = "BOG"
aliases["el dorado"] = "BOG"
aliases["bog"] = "BOG"
```

El adaptador convierte diferentes formatos de entrada a un identificador interno estándar.

## Beneficios

- Flexibilidad de búsqueda
- Mejor experiencia de usuario
- Compatibilidad con múltiples formatos
- Tolerancia a errores de escritura
- Mayor robustez del sistema

---

# Tecnologías Utilizadas

## Backend

- Python
- Flask
- Flask-CORS
- PyMySQL

## Frontend

- HTML5
- CSS3
- JavaScript
- Leaflet.js

## Base de Datos

- MySQL

## DevOps

- Docker
- Git
- GitHub

---

# Instrucciones para Ejecutar el Proyecto

## 1. Clonar repositorio

```bash
git clone https://github.com/usuario/skyroute-enterprise.git
```

---

## 2. Ingresar al proyecto

```bash
cd skyroute-enterprise
```

---

## 3. Configurar Airport Service

```bash
cd airport-service
```

### Crear entorno virtual

```bash
python3 -m venv venv
```

### Activar entorno virtual

```bash
source venv/bin/activate
```

### Instalar dependencias

```bash
pip install flask flask-cors
```

### Ejecutar servicio

```bash
python3 app.py
```

### Puerto

```bash
5000
```

---

## 4. Configurar Itinerary Service

```bash
cd itinerary-service
```

### Crear entorno virtual

```bash
python3 -m venv venv
```

### Activar entorno virtual

```bash
source venv/bin/activate
```

### Instalar dependencias

```bash
pip install flask flask-cors pymysql
```

### Configurar conexión MySQL en app.py

```python
conexion = pymysql.connect(
    host='localhost',
    user='root',
    password='su contraseña',
    database='itinerarios'
)
```

### Ejecutar servicio

```bash
python3 app.py
```

### Puerto

```bash
5001
```

---

## 5. Ejecutar Frontend

Abrir el archivo:

```text
index.html
```

O utilizar Live Server desde Visual Studio Code.

---

# Funcionalidades del Sistema

- Consulta de aeropuertos colombianos
- Visualización de rutas geográficas
- Mapa interactivo
- Creación de itinerarios
- Eliminación de itinerarios
- Dashboard visual empresarial
- Búsqueda inteligente
- Compatibilidad con códigos IATA
- Interfaz responsive

---

# Características Empresariales

- Arquitectura desacoplada
- API REST
- Escalabilidad
- Persistencia de datos
- Integración frontend-backend
- Microservicios independientes
- Diseño responsive
- Visualización geográfica avanzada
- Adaptación inteligente de entradas
- Integración con mapas dinámicos

---

# Autor

Luis Felipe Linares Caycedo
