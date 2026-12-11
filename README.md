# AegisLab — Documento de Diseño Detallado (DDD)

AegisLab es una startup tecnológica ficticia especializada en hacking ético autorizado, auditorías ofensivas y reducción continua de riesgos digitales.

## Diseño del producto

El problema principal detectado es que muchas auditorías generan extensos informes sin convertir las vulnerabilidades en acciones asignadas y verificadas. AegisLab ofrece pentesting manual y automatizado, operaciones Red Team, evaluación cloud y seguimiento de remediación.

La propuesta de valor combina:

- **Alcance autorizado:** reglas de compromiso, activos y horarios claros.
- **Validación técnica:** análisis manual con evidencia reproducible.
- **Prioridad por impacto:** clasificación técnica y de negocio.
- **Cierre verificable:** revalidación después de corregir el hallazgo.

Los usuarios objetivo son responsables de seguridad, equipos técnicos, responsables de cumplimiento y direcciones de organizaciones medianas o grandes. Los planes Essential, Growth y Enterprise cubren desde una prueba puntual hasta un programa continuo.

## Mapa de navegación

```text
index.html
├── public/producto.html
├── public/startup.html
├── public/equipo.html
│   ├── public/team/adrian.html
│   ├── public/team/marcos.html
│   ├── public/team/elena.html
│   └── public/team/david.html
├── public/blog.html
├── public/socios.html
├── public/contacto.html
└── public/faq.html
```

## Criterios de asignación de roles

Al tratarse de una práctica individual, la persona que desarrolla el proyecto asume los roles necesarios y los adapta al equipo ficticio.

- **Adrián López — CEO:** visión de negocio, estrategia y relaciones externas.
- **Marcos Vidal — CTO:** arquitectura técnica, calidad de las pruebas y desarrollo.
- **Elena Ruiz — CPO:** definición del producto, necesidades del usuario y diseño.
- **David Soto — CMO:** identidad visual, comunicación y captación.

Las asignaciones se justifican en perfiles individuales dentro de `public/team/`. Los perfiles representan un equipo ficticio y no deben confundirse con personas reales.

## Tecnologías utilizadas

- **HTML5:** estructura semántica y navegación de todas las páginas.
- **CSS3:** identidad visual compartida, rejillas responsive y componentes reutilizables.
- **JavaScript:** menú adaptable, acordeón de preguntas frecuentes y validación del formulario.
- **GitHub Pages:** despliegue previsto como sitio estático.
- **Imágenes locales:** recursos descargados almacenados en `images/` para evitar dependencias externas innecesarias.

Aprendizajes principales: diseño responsive, organización de rutas relativas, reutilización visual, accesibilidad básica y validación de datos exclusivamente del lado cliente.

## Selección de socios

Se han seleccionado empresas y organizaciones relevantes por su relación con ciberseguridad:

- **CrowdStrike:** plataforma de detección y respuesta, útil para entender ecosistemas EDR.
- **Microsoft Security:** referente en identidad, endpoint y protección cloud empresarial.
- **OWASP:** estándares abiertos y documentación reconocida para evaluación de aplicaciones.
- **Kali Linux:** distribución especializada utilizada ampliamente en entornos de auditoría autorizada.

Todos los enlaces apuntan a las páginas oficiales de las organizaciones.

## Descripción del trabajo realizado

La aplicación se organizó como un sitio estático con páginas independientes y una hoja de estilos global compartida. Se diseñó primero la landing page y su sistema visual; después se completaron producto, empresa, equipo, perfiles, blog, socios, contacto y contenido legal.

La distribución propuesta para el repositorio separa HTML secundario, estilos, JavaScript e imágenes. Los perfiles personales están dentro de `public/team/` y mantienen una navegación coherente con el organigrama.

## URL pública

Completar tras publicar:

`https://USUARIO.github.io/NOMBRE-REPOSITORIO/`

## Problemas encontrados y soluciones

- **Rutas relativas en GitHub Pages:** se verificaron las rutas desde cada nivel de carpeta y se utilizan enlaces relativos consistentes.
- **Validación del formulario:** se añadió una comprobación de campos vacíos, correo válido y longitud mínima sin enviar datos externos.
- **Menú responsive:** el JavaScript alterna el estado visual y la propiedad `aria-expanded`.
- **Carga de recursos:** las imágenes se almacenaron localmente para asegurar disponibilidad y mejorar el control de rutas.

## Conclusiones

El proyecto ofrece una propuesta empresarial coherente, visualmente atractiva y navegable. La toma de decisiones se ha centrado en claridad, trazabilidad y responsabilidad, explicando que el hacking ético solo debe realizarse con autorización. Como práctica individual, el equipo mostrado es ficticio y las páginas personales representan perfiles creados para la actividad.