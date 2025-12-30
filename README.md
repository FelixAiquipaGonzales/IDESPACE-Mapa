# 🌍 IDESPACE | Geovisor - Centro Piscícola "El Ingenio"

![Geovisor Preview](geovisor.png)

## 📖 Descripción del Proyecto

**IDESPACE | Geovisor** es una plataforma web avanzada diseñada para la identificación y propuesta de áreas idóneas para la construcción de piscigranjas en el **Centro Piscícola de Ingenio**, ubicado en Huancayo, Junín.

Esta herramienta surge como respuesta a la necesidad de optimizar la productividad del sector piscícola mediante el uso de tecnologías de información geográfica. Ante problemáticas climáticas y ambientales, este Geovisor integra datos espaciales críticos para facilitar la toma de decisiones informadas, promoviendo el desarrollo sostenible y la reactivación económica local.

### 🎯 Objetivo
Proporcionar una interfaz interactiva y profesional que permita a ingenieros, gestores y usuarios interesados visualizar, analizar y descargar información geoespacial sobre la idoneidad territorial para la acuicultura.

---

## 🚀 Características Principales

El sistema está diseñado como un **Geoportal Integral** que incluye múltiples herramientas de análisis y visualización:

### 1. 🗺️ Visor de Mapas Interactivo
- Navegación fluida sobre el territorio de "El Ingenio".
- Capas base y operativas generadas con precisión geomática.
- Integración de **OpenLayers** y tecnologías web modernas.

### 2. 🗂️ Panel Lateral de Herramientas (Sidebar)
El núcleo de la interacción del usuario se encuentra en el panel lateral, organizado en secciones desplegables:

*   **📄 Metadatos y Recursos**: Acceso directo al Perfil Básico de Metadatos, Servicios Interoperables WMS y descargas de capas en formatos vectoriales.
*   **📍 Leyenda de Capas**: Visualización interactiva de las leyendas para la Unidad Ecológica Económica (UEE), Modelos de Zonas Seguras (SAVI), Zonas Naturalmente Idóneas (NDMI) y Rutas de acceso.
*   **🗺️ Mapas Temáticos**: Visualización directa de mapas en formato PDF de alta calidad para cada submodelo de análisis.
*   **📊 Análisis Estadístico**: Acceso rápido a gráficos y cuadros resumen (Barras, Torta, Estadísticas Generales) para el soporte en la toma de decisiones.
*   **ℹ️ Información**: Datos rápidos sobre la ubicación política (Departamento, Provincia, Distrito) y sistema de referencia (WGS84 UTM-18S).

### 3. 🛠️ Herramientas de Análisis Avanzado
En la sección de "Herramientas" del panel, el usuario dispone de funcionalidades potentes:
-   **📥 Cargar Datos**: Permite al usuario superponer sus propios archivos `.geojson`, `.json`, `.csv`, `.wkt`, `.kmz` o `.zip` directamente sobre el mapa, o pegar código GeoJSON/WKT.
-   **📤 Exportar**: Funcionalidad para descargar los mapas temáticos en PDF.
-   **↔️ Swipe (Comparativa)**: Herramienta de deslizamiento para comparar visualmente diferentes capas o estados del territorio.
-   **🖨️ Imprimir Mapa**: Generación de vistas de impresión del estado actual del visor.

---

## 📚 Manual de Usuario

### Inicio
Al abrir la plataforma (`geovisor.html`), se presentará un mensaje de bienvenida explicando el propósito del proyecto. Haga clic en **"Aceptar"** para ingresar al visor.

### Navegación en el Mapa
- **Zoom**: Utilice la rueda del mouse o los controles `+` / `-` en pantalla.
- **Desplazamiento**: Haga clic y arrastre para mover el mapa.
- **Información de Elementos**: Haga clic sobre cualquier polígono o elemento en el mapa para ver una ventana emergente (popup) con sus atributos detallados.

### Uso del Panel Lateral
Haga clic en el botón de menú (icono de hamburguesa ☰) en la esquina superior izquierda si el panel está oculto.
1.  **Despliegue las secciones** haciendo clic en los encabezados (ej. "Leyenda de capas").
2.  **Active funciones** haciendo clic en los botones correspondientes. Por ejemplo, al hacer clic en *"Unidad Ecológica Económica (UEE)"* en la sección Leyenda, se mostrará la imagen de la leyenda correspondiente.

### Carga de Datos Externos
1.  Diríjase a la sección **Herramientas**.
2.  Haga clic en **"Cargar Datos"**.
3.  Seleccione **"Cargar Archivo"** para subir un archivo local soportado o **"Pegar Código"** para ingresar texto GeoJSON manualmente.
4.  Sus datos se visualizarán automáticamente sobre el mapa base.

---

## 🛠️ Tecnologías Utilizadas

Este proyecto ha sido construido utilizando un stack tecnológico robusto y estándares abiertos:

*   **Frontend**: HTML5, CSS3, JavaScript (Vanilla).
*   **Librerías de Mapas**: 
    *   **OpenLayers**: Para el motor principal del mapa (`VISOR_BASE_FINAL`).
    *   **Leaflet**: Referencias en la estructura base.
*   **Diseño**: FontAwesome (Iconos), CSS Grid/Flexbox para el layout responsivo.
*   **GIS Backend / Procesamiento**: Los datos han sido procesados y generados utilizando software GIS (QGIS/ArcGIS) y exportados para web (QGIS2Web).

---

## 📂 Estructura del Proyecto

```text
Geovisor - FINAL/
├── geovisor.html          # Archivo principal de la aplicación (Entry Point)
├── geovisor.png           # Imagen principal / Portada
├── css/                   # Estilos principales (style.css, loader.css)
├── js/                    # Lógica de la aplicación (main.js)
├── VISOR_BASE_FINAL/      # Núcleo del visor de mapas (OpenLayers/QGIS2Web build)
├── LEYENDA/               # Imágenes de leyendas
├── mapas_tematicos/       # Archivos PDF para descarga/visualización
├── estadistica/           # Gráficos estadísticos
└── borrar/                # (Archivos temporales o de respaldo)
```

---

## 👨‍💻 Autor y Créditos

**Desarrollado por:** Geom. Felix A. Aiquipa Gonzales  
**Copyright:** © 2025 XGEOSPACE  

---

> *Este proyecto es una herramienta profesional para la gestión territorial y la planificación acuícola sustentable.*
