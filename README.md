# Calculadora de Rendimientos (SOFIPOs, Bancos y Tasa Fija)

Proyecto web construido únicamente con **HTML, CSS y JavaScript (ES Modules)** con arquitectura desacoplada entre la lógica de negocio y la capa de presentación.

## Arquitectura

```text
calculo-rendimientos/
├── index.html                 # Punto de entrada HTML
├── css/
│   ├── main.css               # Variables, reset, layout general
│   └── components.css         # Estilos de componentes UI
└── js/
    ├── core/                  # Lógica de negocio pura (sin dependencias del DOM)
    │   ├── models.js          # Definiciones de tipos de instrumentos
    │   ├── validators.js      # Validación de entradas financieras
    │   └── calculator.js      # Fórmulas de rendimiento (simple, compuesto, GAT)
    ├── data/                  # Catálogo de instrumentos y tasas
    │   └── instruments.js
    ├── services/              # Capa de aplicación / orquestación
    │   └── yieldService.js
    └── ui/                    # Capa de presentación (DOM y eventos)
        ├── dom.js
        ├── renderer.js
        └── main.js
```

## Ejecución local

Al usar ES Modules (`type="module"`), se requiere servir los archivos mediante un servidor HTTP local (por ejemplo, `python -m http.server 8000` o Live Server).
