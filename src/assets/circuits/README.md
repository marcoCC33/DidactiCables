# Diagramas de circuitos propios (.svg / .png)

Coloca aquí los archivos `.svg` (recomendado) o `.png` exportados por el equipo desde CircuiTikZ, KiCad, LTspice, Schemdraw o Draw.io.

## Cómo usar un diagrama propio en un ejercicio

Abre el archivo de la unidad correspondiente (`src/data/units/unit1.ts`, `unit2.ts` o `unit3.ts`) y cambia la propiedad `diagram` del ejercicio o ejemplo resuelto a:

```ts
diagram: {
  type: 'custom-image',
  src: '/src/assets/circuits/mi_circuito.svg',
  alt: 'Circuito serie-paralelo con fuente de 16 V y tres resistencias',
  caption: 'Figura 1. Circuito mixto verificado', // opcional
}
```

> Gracias a la configuración de `vite.config.ts`, todos los archivos dentro de `src/assets/` se copian automáticamente al compilar para producción (`dist/src/assets/`).
