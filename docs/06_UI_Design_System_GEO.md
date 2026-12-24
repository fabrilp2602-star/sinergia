# 06 — Sistema Visual Flagship, Bot 3D & Arquitectura GEO 2026

Documento sincronizado con [[BRAND-MANUAL]] y [[ADVERTISING-READINESS]].

## 1. Arquitectura Visual (Midnight Sapphire Metallic + PCB)

- **Modo Claro:** Blanco Showroom (`#f8fbff` / `#ffffff`) con tinta `#04122c`.
- **Modo Oscuro:** Azul Metálico Carro Nuevo (`#020a1c` / `#051431`) con reflejo especular superior (`clear-coat sheen`) y circuitos integrados PCB (`DigitalBrainCircuitBg`).
- **Proporción 90%-Calibrated:** Contenedor `max-w-6xl` (`1152px`), Hero `lg:min-h-[500px]`, escalas tipográficas refinadas sin desbordamiento móvil (`overflow-x-clip`).

```mermaid
flowchart TD
    Hero["Hero Blanco Showroom + PCB"] -->|Escritorio >= 1024px| Bot3D["Spline 3D Bot Interactivo"]
    Hero -->|Móvil < 1024px| FastCTA["CTA Directo Chat IA (0 KB WebGL)"]
    Bot3D -->|Clic directo| OpenChat["Evento sinergia:open-chat -> SinergiaChatbot"]
    Bot3D -->|Scroll 60px -> 360px| ShrinkDock["Animación Scale 0.2 + Translate hacia esquina inferior derecha"]
    ShrinkDock -->|Scroll >= 320px| MiniBot["Dock Mini-Bot Cromo Negro + Visor Cyan"]
    MiniBot -->|Clic| OpenChat
```

## 2. Carrusel Automático 3 Tarjetas (`CapturesCarouselSection`)

- **Escritorio (`md:w-1/3`):** 3 capturas reales visibles simultáneamente, avance suave cada `3000ms` en bucle infinito de 3 copias (`15` nodos).
- **Móvil (`w-full`):** 1 captura centrada a la vez sin desbordamiento horizontal, pausa de `6s` al deslizar o pulsar indicadores.

## 3. Descubrimiento Global SEO & GEO (IA 2026)

```mermaid
graph LR
    Crawlers["Googlebot / Bing / OAI-SearchBot / ClaudeBot / Perplexity / DeepSeek / Grok"] --> Robots["/robots.txt Abierto"]
    Robots --> Sitemap["/sitemap.xml"]
    Robots --> LLMs["/llms.txt & /llms-full.txt"]
    SSR["Next.js Byte-0 SSR"] --> JSONLD["Schema.org: Organization + OfferCatalog ($50/$250) + FAQPage"]
    SSR --> StaticOG["Static <head> og:image .png para WhatsApp"]
```
