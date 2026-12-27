# Masterclass: Gobierna tus macros

Landing page informativa y de registro para la masterclass en vivo **Gobierna tus macros**, enfocada en enseñar a calcular macronutrientes y armar platos equilibrados para pérdida de grasa o aumento de masa muscular.

---

## 🎯 Propósito del sistema

El sistema centraliza la presentación del evento, los métodos de pago disponibles y el flujo de inscripción directa por WhatsApp:

1. **Presentación e información del evento (`Hero`, `Methodology`, `BrandBanner`)**:
   - Fecha confirmada (**Lunes 18 de enero · 2027**), valoración de la comunidad y propuesta de valor.
   - Bloque destacado de inversión única (**\$9.99**) con acceso a comunidad de WhatsApp.
   - Explicación paso a paso de la metodología y enfoque práctico.
2. **Métodos de pago (`PaymentsSection`)**:
   - Acordeón interactivo con 6 opciones de pago: **OKX**, **Binance Pay**, **Airtm**, **PayPal**, **Zinli** y **Pago Móvil (Banesco)**.
   - Botón de copiado rápido al portapapeles para cada dato de transferencia (correo, UID, teléfono, cédula, banco).
3. **Registro e inscripción (`RegistrationForm`)**:
   - Lista de beneficios incluidos en el cupo y resumen de inversión (**\$9.99**).
   - Formulario con validación para nombre, correo, objetivo (`Pérdida de grasa`, etc.), método de pago, referencia/TxID y dudas opcionales.
   - Al enviar, genera automáticamente un mensaje prellenado y redirige al chat de WhatsApp (`+58 412-1570679`) para validar el comprobante.

---

## 🛠️ Tecnologías utilizadas

- **Framework UI**: [React 19](https://react.dev/) (`react`, `react-dom` `^19.3.1`)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) (`~7.0.2`)
- **Build tool**: [Vite](https://vite.dev/) (`^8.3.6`) con `@vitejs/plugin-react` (`^6.1.2`)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) (`^4.3.5` + `@tailwindcss/vite`)
- **Iconografía**: [Lucide React](https://lucide.dev/) (`^1.77.0`)
- **Linter**: [Oxlint](https://oxc.rs/) (`^1.90.0`)
- **Despliegue**: Configurado para [Vercel](https://vercel.com/) (`vercel.json`)

---

## 📁 Estructura del proyecto

```text
masterclass/
├── index.html                  # Documento HTML principal
├── package.json                # Dependencias y scripts
├── pnpm-lock.yaml              # Lockfile de pnpm
├── tsconfig.json               # Configuración base de TypeScript
├── tsconfig.app.json           # Configuración TS para la app
├── tsconfig.node.json          # Configuración TS para entorno Node/Vite
├── vite.config.ts              # Configuración de Vite y Tailwind
├── vercel.json                 # Configuración de despliegue en Vercel
├── .oxlintrc.json              # Reglas de linting de Oxlint
└── src/
    ├── main.tsx                # Punto de entrada de React
    ├── App.tsx                 # Layout principal de la landing
    ├── App.css                 # Estilos adicionales de la app
    ├── index.css               # Estilos globales y tokens de Tailwind
    ├── assets/                 # Imágenes y recursos estáticos
    │   ├── hero-plato.jpg
    │   ├── hero-detalle.jpg
    │   ├── banner-plato.jpg
    │   ├── cat-proteinas.jpg
    │   ├── cat-carbohidratos.jpg
    │   └── cat-grasas.jpg
    ├── data/
    │   └── masterclass.ts      # Datos centralizados (navegación, métodos de pago, etc.)
    └── components/
        ├── ui/
        │   └── Eyebrow.tsx     # Etiqueta reutilizable de sección
        ├── Navbar.tsx          # Barra de navegación superior
        ├── Hero.tsx            # Sección principal con precio ($9.99) y prueba social
        ├── Methodology.tsx     # Metodología de la masterclass
        ├── BrandBanner.tsx     # Banner visual intermedio
        ├── PaymentsSection.tsx # Acordeón de métodos de pago con copiado rápido
        ├── RegistrationForm.tsx# Formulario de inscripción y redirección a WhatsApp
        ├── FoodsSection.tsx    # Sección de alimentos / macronutrientes
        ├── GoalsSection.tsx    # Sección de objetivos
        └── Footer.tsx          # Pie de página
```

---

## 🚀 Instalación y comandos

Asegúrate de tener instalado **Node.js** y **pnpm** (o npm).

```bash
# 1. Instalar dependencias
pnpm install

# 2. Iniciar servidor de desarrollo
pnpm dev

# 3. Ejecutar linter (Oxlint)
pnpm lint

# 4. Compilar para producción (TypeScript + Vite)
pnpm build

# 5. Previsualizar el build de producción
pnpm preview
```
