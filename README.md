# DidactiCables — Circuitos Eléctricos en Corriente Directa

Aplicación web educativa interactiva para aprender y practicar análisis de circuitos eléctricos en corriente directa (CD) con diagramas SVG dinámicos, teoría previa, retroalimentación con fórmulas en KaTeX, examen de salto por unidad y Modo Docente.

## Contenido del curso

- **Unidad 1 · Fundamentos:** Voltaje, corriente, resistencia, Ley de Ohm y potencia eléctrica.
- **Unidad 2 · Asociaciones y Divisores:** Resistencias en serie y paralelo, divisores de voltaje y corriente.
- **Unidad 3 · Análisis de Circuitos:** Leyes de Kirchhoff (LVK y LCK) e introducción a nodos y mallas.

## Requisitos previos

- **Node.js** (v20.11 o superior recomendado) y **npm**.

## Instalación y ejecución local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. *(Opcional)* Configura el PIN del Modo Docente copiando `.env.example` a `.env`:

   ```env
   VITE_TEACHER_PIN=1234
   ```

   Si no se define `VITE_TEACHER_PIN`, la aplicación usa `1234` por defecto.

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   La aplicación quedará disponible en `http://localhost:3000`.

## Scripts disponibles

| Script | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo Vite en el puerto `3000`. |
| `npm run build` | Genera el paquete de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación generada en `dist/`. |
| `npm run check` | Ejecuta verificación de tipos, linter y pruebas unitarias (`typecheck && lint && test`). |
| `npm run typecheck` | Verifica el tipado estricto con TypeScript (`tsc --noEmit`). |
| `npm run lint` | Analiza el código fuente en `src/` con Oxlint. |
| `npm run test` | Ejecuta las pruebas unitarias con Vitest. |
| `npm run format` | Formatea el código fuente y documentación con Prettier. |
