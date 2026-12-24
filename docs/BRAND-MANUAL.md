# Manual de marca — SinergIA Tech

Versión 1.1 · 18 de diciembre de 2026

## Esencia

SinergIA Tech es la unidad tecnológica del ecosistema SinergIA. Convierte ideas y necesidades operativas en productos digitales reales: sitios, plataformas, automatizaciones e inteligencia artificial aplicada.

**Tagline institucional:** “De la idea al sistema. Del sistema al crecimiento.”

La marca debe sentirse clara, técnica, humana y confiable. No debe parecer una marca de proveedor de infraestructura: NVIDIA, Google, xAI/Grok y otros servicios son dependencias internas, nunca marcas visuales de SinergIA Tech.

## Logotipo

- Marca principal: wordmark `SinergIA Tech` con “IA” resaltado en azul tecnológico.
- Símbolo oficial: el icono de cinta tecnológica disponible en `public/images/brand/sinergia-icon.png`.
- Favicon: `public/images/brand/sinergia-favicon.png`; conserva el símbolo oficial a 64 px.
- Open Graph: `public/images/og/sinergia-og.svg`; debe mantener el nombre y la promesa institucional.
- El componente fuente es `src/components/ui/Logo.tsx`; no reemplazarlo por logos de modelos, proveedores o proyectos aliados.

### Usos correctos

- Dejar aire alrededor del símbolo equivalente, como mínimo, a la mitad de su ancho.
- Usar la versión clara sobre fondos oscuros y la versión automática sobre superficies claras.
- Mantener la proporción original; no estirar, comprimir ni aplicar `object-fill`.
- En capturas de proyectos, conservar el logo real del proyecto y rotularlo como iniciativa independiente o relacionada.

### Usos incorrectos

- No usar los logos NVIDIA, Google, xAI, Grok, SmileGlow u otro proveedor como logo de SinergIA Tech.
- No poner logotipos de aliados dentro del favicon, header o wordmark institucional.
- No agregar sombras, degradados o efectos que vuelvan ilegible el símbolo a 16–32 px.
- No generar capturas ficticias como si fueran métricas o productos propios.

## Sistema visual

### Colores principales

La paleta se define a partir del símbolo oficial de SinergIA Tech: azul profundo para confianza y estructura, azul eléctrico para tecnología, y cyan/aqua para conexión, movimiento e inteligencia aplicada. Esta dirección reemplaza los acentos coral, violeta, lima, amarillo y naranja de exploraciones anteriores.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--accent-tech` | `#02317D` | `#19C1D2` | Tecnología, enlaces, foco y CTA secundario |
| `--accent-cyan` | `#19C1D2` | `#75E8E4` | Detalles de conexión y estados activos |
| `--accent-energy` | `#0A65C7` | `#5AA9FF` | Confirmación, progreso y operaciones |
| `--accent-ai` | `#0B7F9D` | `#19C1D2` | IA, automatización y capacidades inteligentes |
| `--bg-canvas` | `#F3F8FA` | `#011A46` | Fondo principal |
| `--text-primary` | `#011A46` | `#F2FBFD` | Texto principal |

Colores de referencia del símbolo: `#011A46` navy, `#02317D` azul profundo, `#0A65C7` azul eléctrico, `#19C1D2` cyan y `#75E8E4` aqua. El blanco de soporte es `#F2FBFD`.

Los tokens viven en `src/app/globals.css`. Los componentes deben preferir tokens CSS sobre colores aislados.

### Tipografía

- Display: Plus Jakarta Sans, para titulares y wordmark.
- Texto: DM Sans, para lectura, formularios y navegación.
- Técnica: JetBrains Mono, para etiquetas, estados y metadatos.

## Imágenes y capturas

- Las capturas de proyectos deben mostrar desktop y móvil cuando existan.
- El recorte debe preservar la interfaz completa y no forzar proporciones.
- El hero institucional usa visuales abstractos de sistemas, automatización e IA propios de la identidad; no usa capturas de un cliente como si fueran la identidad institucional.
- Las imágenes abstractas de portada deben respetar exclusivamente la paleta de marca: navy, azul eléctrico, cyan, aqua y blanco. No usar coral, violeta, lima, amarillo, naranja o rojo como acentos de marca.
- Las capturas reales de proyectos se reservan para sus páginas de detalle y deben estar rotuladas como proyectos independientes o relacionados.
- Las animaciones deben ser sutiles: hover, brillo controlado, desplazamiento corto y respeto de `prefers-reduced-motion`.
- Todo asset nuevo debe tener nombre semántico, alt text y una ruta estable bajo `public/images/brand/` o la carpeta del proyecto correspondiente.

## Accesibilidad y producto

- Contraste AA como mínimo para texto normal.
- Foco visible y navegación por teclado en botones, carruseles, menú y chatbot.
- `alt` descriptivo para imágenes informativas; `alt=""` para decoración.
- No esconder información crítica detrás de animaciones, hover o un popup.
- Los CTA institucionales dirigen al formulario `/contacto`; WhatsApp solo aparece como canal explícito de contacto.

## Checklist antes de publicar

- [ ] Header, footer, favicon y Open Graph muestran SinergIA Tech.
- [ ] No aparece un logo de proveedor como identidad institucional.
- [ ] Hero y capturas conservan proporción y margen en desktop y móvil.
- [ ] Proyectos independientes están etiquetados como tales.
- [ ] Formularios tienen labels, foco, autocomplete y mensajes de error accesibles.
- [ ] `npm run lint`, `npm run build` y `modern-web-guidance legacy-scan .` pasan.
