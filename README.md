# Portfolio de Carlos Muñoz Aceituno

Portfolio personal para presentar mi perfil profesional, experiencia, formación, conocimientos técnicos y proyectos.

El proyecto está maquetado con HTML semántico y CSS. Las páginas comparten una identidad visual y una navegación común.

## Estado del proyecto

- **HTML:** cuatro páginas maquetadas.
- **CSS:** estilos compartidos, estilos específicos y media queries.
- **Responsive:** revisado en distintos tamaños de pantalla.
- **JavaScript:** reservado para la PEC 5.
- **Interacciones:** preparadas para desarrollarse en la PEC 5.

## Páginas

| Página | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `index.html` | Presentación, especialidades técnicas, experiencia y proyectos destacados. |
| Sobre mí | `sobre-mi.html` | Perfil profesional, trayectoria, formación, competencias e idiomas. |
| Proyectos | `proyectos.html` | Espacio para presentar proyectos personales y académicos. |
| Contacto | `contacto.html` | Correo electrónico, teléfono y ubicación. |

## Estructura del proyecto

```text
portfolio-carlos-munoz/
├── index.html
├── sobre-mi.html
├── proyectos.html
├── contacto.html
├── css/
│   └── style.css
├── svg/
│   └── favicon.svg
└── README.md
```

## Componentes reutilizados

Las páginas comparten varios elementos para mantener una navegación y una identidad visual coherentes:

- **Cabecera y navegación:** marca personal y enlaces a las cuatro páginas.
- **Botones de acción:** enlaces destacados, como «Hablemos» o «Ver proyectos».
- **Pie de página:** navegación y datos de contacto.
- **Tarjetas de proyecto:** estructura repetida para presentar los proyectos destacados en la página de inicio.

## Navegación entre páginas

```mermaid
flowchart TD
    Inicio["Inicio<br/>index.html"]
    SobreMi["Sobre mí<br/>sobre-mi.html"]
    Proyectos["Proyectos<br/>proyectos.html"]
    Contacto["Contacto<br/>contacto.html"]

    Inicio <--> SobreMi
    Inicio <--> Proyectos
    Inicio <--> Contacto
    SobreMi <--> Proyectos
    SobreMi <--> Contacto
    Proyectos <--> Contacto
```

## Tecnologías

- HTML5
- CSS3
- Markdown y Mermaid para la documentación

JavaScript y Sass no se utilizan en esta fase.

## Criterios de maquetación

- Uso de etiquetas semánticas como `header`, `nav`, `main`, `section`, `article` y `footer`.
- Navegación organizada con listas en la cabecera y el pie de página.
- Clases descriptivas con nombres separados por guiones.
- Atributos de accesibilidad para identificar la navegación, los títulos de sección y la página activa.
- Media queries para adaptar la presentación a diferentes tamaños de pantalla.
- Sin transiciones ni animaciones en esta fase.

## Adaptación del diseño

La estructura visual traslada a las páginas las secciones de presentación, especialidades, experiencia y proyectos. La identidad del portfolio utiliza el monograma CMA y el nombre completo Carlos Muñoz Aceituno.

Las tarjetas de proyectos son provisionales. Se sustituirán por proyectos reales cuando estén seleccionados, para no presentar trabajos o resultados inventados.

## Diseño de referencia

[Ver el diseño compartido en Stitch](https://stitch.google.com/projects/16057854777855212733)

La consigna pide un enlace o una captura del diseño de Figma de la PEC 3. Si ese diseño está en Figma, añadir aquí su enlace o una captura.