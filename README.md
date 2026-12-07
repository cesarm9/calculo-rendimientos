# Calculadora de Rendimientos (Nu, Revolut y Mercado Pago)

🔗 **Demo en vivo (GitHub Pages):** https://cesarm9.github.io/calculo-rendimientos/

Proyecto web construido únicamente con **HTML, CSS y JavaScript** con arquitectura desacoplada entre la lógica de negocio, datos, servicios y capa de presentación.

## Arquitectura

```text
calculo-rendimientos/
├── index.html                           # Punto de entrada HTML
├── .github/workflows/
│   └── update-nu-rates.yml              # Actualización diaria automática de tasas
├── scripts/
│   └── update-nu-rates.mjs              # Crawler Node.js para Nu y Mercado Pago
├── css/
│   ├── main.css                         # Variables, reset, layout general
│   └── components.css                   # Estilos de componentes UI
└── js/
    ├── core/                            # Lógica de negocio pura (sin dependencias del DOM)
    │   ├── models.js                    # Categorías y modalidades de capitalización
    │   ├── validators.js                # Validación de entradas financieras
    │   ├── calculator.js                # Cálculo de rendimiento (simple, compuesto, topes y tramos)
    │   ├── nuHtmlParser.js              # Parser determinista de histórico de Nu México
    │   └── mercadoPagoHtmlParser.js     # Parser determinista de tasas de Mercado Pago
    ├── data/                            # Catálogo de instrumentos y tasas generadas
    │   ├── nuRates.generated.js
    │   └── instruments.js
    ├── services/                        # Capa de aplicación y crawling en navegador
    │   ├── ratesCrawlerService.js
    │   └── yieldService.js
    └── ui/                              # Capa de presentación (DOM y eventos)
        ├── dom.js
        ├── renderer.js
        └── main.js
```

## Ejecución local

Abre directamente `index.html` en tu navegador (funciona tanto vía `file://` como desde un servidor HTTP local).
