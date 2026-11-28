# VoltPath — Circuitos Eléctricos en Corriente Directa

Aplicación web educativa interactiva estilo Duolingo diseñada para aprender y practicar análisis de circuitos eléctricos en corriente directa (CD) mediante un mapa visual progresivo de 3 unidades, 6 niveles y 24 ejercicios verificados con diagramas esquemáticos en SVG.

---

## Revisión del Usuario y Decisiones Clave

> [!IMPORTANT]
> Las siguientes decisiones fueron confirmadas durante la fase de aclaración y guiarán el diseño y desarrollo de la aplicación.

- **Desbloqueo de niveles (Confirmado)**: Progresión secuencial estricta. El Nivel 1 inicia desbloqueado y completar cada nivel habilita automáticamente el siguiente en el mapa de aprendizaje.
- **Simbología eléctrica en SVG (Confirmado)**: Norma **ANSI/IEEE** con resistencias en zigzag clásico, fuentes de voltaje CD con polaridad explícita (`+`/`−`), fuentes de corriente con flecha direccional y nodos etiquetados.
- **Gamificación y apoyo en ejercicios (Confirmado)**: Sistema de puntos **XP**, contador de **racha de aciertos** consecutivos y botón de **Formulario rápido** accesible durante la resolución de ejercicios sin perder el avance de la pregunta actual.
- **Idioma y accesibilidad**: Interfaz 100% en español, responsiva para móvil y escritorio, intuitiva sin necesidad de manual y con estados comunicados mediante icono, texto y color de forma simultánea.

---

## 1. Visión General y Concepto Principal

- **Qué ofrece**: Una ruta de aprendizaje estructurada en 3 unidades y 6 niveles que combina microlecciones visuales con práctica inmediata:
  - **Unidad 1 — Fundamentos**: Nivel 1 (*Voltaje, corriente y resistencia*) y Nivel 2 (*Ley de Ohm y potencia*).
  - **Unidad 2 — Asociaciones y Divisores**: Nivel 3 (*Serie y paralelo*) y Nivel 4 (*Divisores de voltaje y corriente*).
  - **Unidad 3 — Análisis de Circuitos**: Nivel 5 (*Leyes de Kirchhoff*) y Nivel 6 (*Introducción a nodos y mallas*).
- **Público objetivo**: Estudiantes de ingeniería, bachillerato técnico o cursos introductorios de física/electrónica, así como docentes que necesiten consultar rápidamente el banco de reactivos y soluciones en clase.
- **Valor principal**: Elimina la fricción entre la teoría de libro y el cálculo práctico mediante diagramas eléctricos limpios, validación numérica tolerante al redondeo (±3%) y retroalimentación escalonada en dos intentos que guía al estudiante con pistas antes de revelar el procedimiento.

---

## 2. Experiencia de Usuario y Diseño Visual

### Flujos Principales de Usuario

1. **Mapa de Aprendizaje (Inicio)**:
   - Barra superior limpia con la identidad de la app, resumen compacto de progreso (XP y racha) y el botón discreto **Modo Docente**.
   - Ruta visual vertical por unidades con nodos interactivos numerados (1 al 6). Cada nodo distingue claramente su estado: *Completado* (verde esmeralda con calificación), *Disponible* (azul eléctrico con invitación a iniciar) y *Bloqueado* (superficie tonal neutra con candado).
   - En escritorio, diseño equilibrado de dos zonas: mapa de recorrido principal acompañado por un panel lateral de resumen de avance, medallas por unidad y acceso rápido al formulario general. En móvil, flujo vertical fluido a una columna.
2. **Pantalla A — Teoría Previa del Nivel**:
   - Encabezado con contexto de unidad y nivel, explicación breve dividida en bloques digeribles (sin muros de texto), tarjetas tonales de **fórmulas clave** con variables tipografiadas en estilo matemático/monoespaciado, un **ejemplo resuelto paso a paso** con su diagrama SVG ANSI/IEEE y el botón principal tipo píldora **Comenzar Ejercicios**.
3. **Pantalla B — Práctica (4 Ejercicios por Nivel)**:
   - Barra superior de sesión con botón de salida, barra de progreso segmentada (1/4 a 4/4), indicador de racha activa y botón **Formulario** para consultar ecuaciones clave en un panel deslizable.
   - Área principal centrada con enunciado claro, diagrama esquemático SVG responsivo (`w-full h-auto max-w-md mx-auto` con `viewBox`) y control de respuesta adaptado al tipo de ejercicio:
     - *Opción múltiple*: Tarjetas de selección táctiles (`rounded-3xl`, altura táctil $\ge 48\text{px}$) con letra de opción y estado activo bien contrastado.
     - *Respuesta numérica*: Campo numérico de alta legibilidad con soporte para punto o coma decimal y etiqueta fija de unidad a la derecha (`Ω`, `V`, `A`, `W`).
   - **Panel Inferior (Bottom Sheet) de 2 Intentos**:
     - **Acierto** (1.er o 2.do intento): Panel verde esmeralda con icono de verificación, XP otorgados y botón píldora **Continuar**.
     - **1.er error**: Panel ámbar con icono de bombilla, mensaje de aliento y una **pista pedagógica específica** que orienta el planteamiento sin revelar la respuesta, junto al botón **Intentar de nuevo**.
     - **2.do error**: Panel rojo coral con la **respuesta exacta** y el **procedimiento paso a paso** detallado antes de habilitar el botón **Continuar**.
4. **Pantalla C — Resultados del Nivel**:
   - Resumen visual al completar los 4 ejercicios: total de aciertos, errores, puntuación porcentual, XP acumulados en la sesión y estado de desbloqueo del siguiente nivel.
   - Acciones claras tipo píldora: **Siguiente Nivel** (si aplica), **Repasar Nivel** y **Volver al Mapa**.
5. **Modo Docente (PIN `1234`)**:
   - Al pulsar el botón discreto **Modo Docente** en la barra superior, se abre un modal limpio para ingresar el PIN de 4 dígitos (`1234`) con retroalimentación inmediata ante PIN incorrecto.
   - Una vez autenticado, muestra el **Banco completo de 24 preguntas y respuestas**, filtrable por unidad y nivel, exhibiendo para cada reactivo su diagrama SVG, tipo de pregunta, respuesta exacta (con rango ±3% si es numérica), pista del primer error y procedimiento completo paso a paso. Incluye también una acción controlada para reiniciar el progreso local del estudiante en demostraciones.

### Identidad Visual y Sistema de Diseño

- **Dirección estética**: Material Design 3 moderno aplicado a educación técnica — luminoso, táctil, estructurado y sin ruido visual decorativo.
- **Paleta de color (Regla 60-30-10)**:
  - **60% Lienzo dominante**: Fondo claro `#F8FAFC` (`--background`) para reducir fatiga visual durante el estudio.
  - **30% Superficies estructurales**: Tarjetas blancas `#FFFFFF` y superficies tonales azuladas/neutras (`#F1F5F9`, `#EFF6FF`) con bordes sutiles (`#E2E8F0`), radios generosos (`rounded-3xl`) y elevación de un solo nivel.
  - **10% Acentos semánticos y de acción**:
    - Azul eléctrico (`#2563EB`) para acciones principales, nivel activo y foco.
    - Verde esmeralda (`#059669` / superficie `#ECFDF5`) para aciertos y niveles completados.
    - Ámbar (`#D97706` / superficie `#FFFBEB`) para pistas en primer error y racha activa.
    - Rojo coral (`#DC2626` / superficie `#FEF2F2`) para segundo error y revelación de procedimiento.
- **Tipografía y jerarquía**:
  - **Títulos y encabezados**: `Plus Jakarta Sans` (SemiBold/Bold) con `text-wrap: balance`.
  - **Cuerpo de lectura**: `DM Sans` (Regular/Medium, 15px–16px, interlineado cómodo).
  - **Fórmulas, valores eléctricos y métricas**: `IBM Plex Mono` con figuras tabulares (`tabular-nums`) para alinear valores de voltaje, corriente, resistencia y puntajes.
- **Botones y microinteracciones**:
  - Botones de acción principal y secundaria en formato píldora (`rounded-full`) con respuesta rápida ($\le 200\text{ms}$), estados `focus-visible` nítidos y animaciones suaves del Bottom Sheet y transiciones de pantalla usando `motion` (respetando `prefers-reduced-motion`).
  - Metadatos estáticos (unidad, tipo de pregunta, conteos) presentados como texto limpio con separadores tipográficos (`·`), evitando saturación de etiquetas cápsula.

---

## 3. Decisiones Clave de Producto y Compromisos

- **Motor declarativo de diagramas SVG en norma ANSI/IEEE**:
  - *Enfoque elegido*: Componente SVG vectorial parametrizado que renderiza circuitos reales por topología (circuito simple CD, serie de 2–3 resistencias, paralelo de 2–3 ramas, red mixta serie-paralelo, divisor de voltaje, divisor de corriente, nodo con corrientes de Kirchhoff, malla cerrada de voltajes, red de 2 nodos y red de 2 mallas) con resistencias en zigzag ANSI/IEEE, etiquetas nítidas y marcadores de polaridad/corriente.
  - *Por qué*: Garantiza precisión técnica, nitidez perfecta en cualquier tamaño de pantalla (`viewBox` responsivo), coherencia visual total con la paleta clara y cero dependencia de imágenes externas.
  - *Alternativas descartadas*: Imágenes raster estáticas (se pixelan, son difíciles de mantener y no garantizan legibilidad uniforme en etiquetas pequeñas).
- **Motor de validación numérica con tolerancia ±3%**:
  - *Enfoque elegido*: Normalización de entrada (acepta `.` y `,`, ignora espacios), validación de número finito y comparación relativa `|valorUsuario - valorExacto| <= |valorExacto| * 0.03` (con margen absoluto mínimo para resultados iguales a `0`).
  - *Por qué*: Evita frustrar al estudiante cuando redondea a 1 o 2 decimales (por ejemplo, `3.33` frente a `3.333... Ω`), manteniendo rigor académico.
- **Persistencia local en navegador (`localStorage`)**:
  - *Enfoque elegido*: Estado serializado con esquema versionado en `localStorage` que guarda niveles completados, mejor puntaje por nivel, XP acumulado y racha.
  - *Por qué*: Cumple directamente el requisito de conservar el progreso al reabrir el navegador sin requerir creación de cuentas ni latencia de red.
- **Separación estricta de currículo y presentación**:
  - *Enfoque elegido*: Todo el contenido pedagógico (teoría, fórmulas, ejemplos resueltos y los 24 ejercicios verificados matemáticamente con sus especificaciones de diagrama, pistas y procedimientos) vive aislado en un módulo de datos dedicado.
  - *Por qué*: Facilita auditar la exactitud matemática de cada ejercicio, alimentar simultáneamente el flujo del estudiante y el Modo Docente, y escalar futuras unidades sin tocar la lógica de interfaz.

---

## 4. Arquitectura Técnica y Estrategia de Datos *(Referencia Técnica)*

### Diagrama de Arquitectura y Componentes

```
┌──────────────────────────────────────────────────────────────────────┐
│                         Capa de Datos y Estado                       │
│  ┌──────────────────────────┐    ┌────────────────────────────────┐  │
│  │ Currículo Verificado     │    │ Persistencia localStorage      │  │
│  │ (3 Unidades, 6 Niveles,  │    │ (nivelesCompletados, puntajes, │  │
│  │  Teoría + 24 Ejercicios) │    │  XP, rachaActual, rachaMax)    │  │
│  └────────────┬─────────────┘    └───────────────┬────────────────┘  │
└───────────────┼──────────────────────────────────┼───────────────────┘
                ▼                                  ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     Orquestador Principal (App)                      │
│   Enrutamiento de vista: Mapa | Teoría | Práctica | Resultados       │
│   Modales globales: PIN Docente (1234) → Banco Docente | Formulario  │
└───────┬──────────────────┬──────────────────┬──────────────────┬─────┘
        ▼                  ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐  ┌──────────────┐
│ Barra Superior│  │ Mapa Visual   │  │ Flujo Nivel   │  │ Modo Docente │
│ • Marca       │  │ • 3 Unidades  │  │ • Pantalla A  │  │ • Gate PIN   │
│ • XP y Racha  │  │ • 6 Nodos     │  │   (Teoría)    │  │ • Filtros    │
│ • Botón       │  │   secuenciales│  │ • Pantalla B  │  │ • 24 Reactivos│
│   Modo Docente│  │ • Panel Avance│  │   (4 Ejerc. + │  │   con SVG y  │
│               │  │               │  │    SVG ANSI + │  │   soluciones │
│               │  │               │  │    BottomSheet│  │              │
│               │  │               │  │    2 intentos)│  │              │
│               │  │               │  │ • Pantalla C  │  │              │
│               │  │               │  │   (Resultados)│  │              │
└───────────────┘  └───────────────┘  └───────────────┘  └──────────────┘
```

### Modelo de Datos y Estado

- **Entidades del currículo**:
  - `Unit`: identificador, número (1–3), título, descripción breve y arreglo de niveles.
  - `Level`: identificador (1–6), título, subtítulo, objeto de teoría (`summary`, `keyFormulas`, `workedExample` con diagrama SVG y pasos) y exactamente 4 `Exercise`.
  - `Exercise`: identificador único, tipo (`multiple-choice` | `numeric`), enunciado, especificación de diagrama SVG ANSI/IEEE, opciones o valor numérico exacto con unidad (`Ω`, `V`, `A`, `W`), pista pedagógica para el 1.er error y arreglo de pasos de resolución para el 2.do error.
- **Estado persistido del estudiante**:
  - `completedLevels`: mapa de nivel completado con mejor puntuación (0–100%), mejores aciertos (0–4) y fecha de completado.
  - `xp`: puntos totales acumulados (+25 XP por acierto al primer intento, +15 XP por acierto al segundo intento, +40 XP bono al completar nivel).
  - `currentStreak` y `bestStreak`: contador de respuestas correctas consecutivas.

### Mapeo de Componentes Interactivos y Transiciones de Estado

- **Mapa Visual**: Calcula el estado de cada nodo (`completed`, `unlocked`, `locked`) según el nivel inmediato anterior; hacer clic en un nodo desbloqueado o completado carga la **Pantalla A (Teoría)**.
- **Pantalla A (Teoría)**: Permite revisar conceptos, fórmulas y ejemplo resuelto; el botón **Comenzar Ejercicios** inicializa una sesión limpia de 4 reactivos en la **Pantalla B**.
- **Pantalla B (Práctica)**:
  - Gestiona `exerciseIndex` (0–3), `attempt` (1 o 2), `selectedOption` o `numericInput`, `sheetState` (`idle` | `correct` | `hint` | `solution`) y métricas de la sesión (`correctCount`, `errorCount`, `sessionXp`).
  - Al pulsar **Comprobar**: evalúa la respuesta (exacta para opción múltiple; tolerancia ±3% para numérica). Si acierta, incrementa `correctCount`, suma XP, incrementa racha y abre el Bottom Sheet verde. Si falla en el intento 1, cambia a `hint` (Bottom Sheet ámbar) y al pulsar **Intentar de nuevo** limpia el bloqueo y pasa a `attempt = 2`. Si falla en el intento 2, registra el error, reinicia la racha activa y abre el Bottom Sheet rojo con procedimiento y respuesta exacta.
  - Botón **Formulario**: abre el panel de consulta de fórmulas clave de la unidad actual y previas sin alterar el estado del ejercicio en curso.
- **Pantalla C (Resultados)**: Al finalizar el 4.º ejercicio, persiste el nivel como completado en `localStorage` (actualizando mejor puntaje si supera el previo), suma el bono de XP, desbloquea el siguiente nivel y presenta las acciones de continuación o repaso.
- **Modo Docente**: El modal de PIN valida estrictamente `1234` antes de montar el visor del banco completo; permite filtrar por unidad/nivel y revisar cada diagrama SVG junto a su respuesta, tolerancia, pista y pasos de solución.
