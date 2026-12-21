# Pablo Sommer Coaching

Landing page desarrollada para Pablo Sommer, atleta y entrenador de Powerlifting y Streetlifting, con el objetivo de presentar sus servicios de entrenamiento online y facilitar el contacto con potenciales atletas.

El proyecto surge de una necesidad real de centralizar la información sobre sus asesorías, su experiencia deportiva y su metodología de trabajo en un mismo sitio.

## Funcionalidades

- Diseño responsive para dispositivos móviles, tablets y escritorio.
- Presentación del entrenador y su trayectoria deportiva.
- Información sobre Powerlifting y Streetlifting.
- Descripción de las asesorías personalizadas.
- Sección de preguntas frecuentes.
- Formulario de contacto dividido en tres pasos.
- Campos dinámicos según la disciplina seleccionada.
- Validación de datos en tiempo real.
- Envío de consultas mediante Formspree.
- Aviso al abandonar un formulario incompleto.
- Enlaces a redes sociales y medios de contacto.
- Política de privacidad.

## Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| React | Desarrollo de la interfaz |
| TypeScript | Tipado estático |
| Vite | Entorno de desarrollo y compilación |
| Tailwind CSS | Estilos y diseño responsive |
| React Router | Navegación |
| React Hook Form | Gestión del formulario |
| Yup | Validación de datos |
| Formspree | Recepción de consultas |
| Lucide React | Iconografía |
| ESLint | Análisis estático del código |

## Formulario de asesoría

El formulario está dividido en tres etapas para facilitar la carga de información.

1. **Datos personales**  
   Nombre, correo electrónico y disciplina deportiva.

2. **Entrenamiento**  
   Experiencia, frecuencia semanal y marcas personales según la disciplina seleccionada.

3. **Objetivos**  
   Objetivos deportivos, presentación personal y medios de contacto opcionales.

Los ejercicios disponibles se adaptan a la disciplina elegida por el atleta.

| Ejercicio | Powerlifting | Streetlifting | Ambas |
| --- | :---: | :---: | :---: |
| Sentadilla | Sí | Sí | Sí |
| Press de banca | Sí | — | Sí |
| Peso muerto | Sí | — | Sí |
| Muscle-up | — | Sí | Sí |
| Dominadas | — | Sí | Sí |
| Fondos | — | Sí | Sí |

Las marcas personales son opcionales para permitir que personas sin experiencia competitiva también puedan realizar una consulta.

## Instalación

### Requisitos

- Node.js
- npm
- Git

### Clonar el repositorio

```bash
git clone https://github.com/agustinQuinteros2030/pablo-sommer-coaching.git
```

```bash
cd pablo-sommer-coaching
```

### Instalar dependencias

```bash
npm install
```

### Variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia el archivo `.env.example`.

```env
VITE_FORMSPREE_ID=your_form_id
VITE_SITE_URL=https://your-domain.com
```

Para configurar Formspree se debe utilizar únicamente el identificador del formulario.

### Ejecutar el proyecto

```bash
npm run dev
```

Por defecto, el servidor de desarrollo estará disponible en http://localhost:5173.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Verifica los tipos y genera la versión de producción |
| `npm run preview` | Permite visualizar la compilación localmente |
| `npm run lint` | Ejecuta ESLint |
| `npm run generate:cover` | Genera la imagen de presentación para redes sociales |

## Decisiones técnicas

Se eligió React con TypeScript para organizar la interfaz en componentes reutilizables y mantener un tipado consistente durante el desarrollo.

Tailwind CSS permitió trabajar con una identidad visual personalizada y adaptar las distintas secciones a diferentes tamaños de pantalla.

Para el formulario se utilizó React Hook Form junto con Yup, separando las reglas de validación de la interfaz.

Dado que el proyecto únicamente requiere recibir solicitudes de asesoría, se optó por integrar Formspree para simplificar la infraestructura y reducir los costos de mantenimiento.

## Control de versiones

El proyecto utiliza dos ramas principales.

- `main` — Versiones estables destinadas a producción.
- `develop` — Desarrollo de funcionalidades y correcciones.

Los mensajes de commit siguen la convención de Conventional Commits.

## Autor

**Agustín Quinteros Serra**

- [GitHub](https://github.com/agustinQuinteros2030)
- [LinkedIn](https://www.linkedin.com/in/agustin-quinteros-serra-7a2a95251/)

## Créditos

Proyecto desarrollado para [Pablo Sommer](https://www.instagram.com/pablo__sommer/).

Las fotografías, la identidad visual y el contenido deportivo pertenecen a sus respectivos titulares.