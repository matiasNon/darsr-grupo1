# DARSR · Sistema de gestión de la migración segura a AWS

Evaluación 3+4 de **Diseño de Arquitectura de Redes Seguras** (INACAP La Serena, docente Daniel Ruz Moreno).
Aplicación web estática (HTML + JavaScript sin dependencias) que reemplaza al informe tradicional: se ingresan los datos de la infraestructura on premise de **TecnoNorte** (topología, tienda web y base de datos) y el sistema gestiona el alcance, el inventario, los riesgos, los controles, el plan de migración a AWS, la verificación y la política de seguridad, y genera el documento técnico en PDF.

| | |
|---|---|
| Grupo | **1** (se define en el módulo *Alcance*; actualiza todos los identificadores) |
| Integrantes | Matias Nonque, Diego Barraza, Sergio Cubelli |
| Sistema | `https://darsr-grupo1.pages.dev` |
| Repositorio | `https://github.com/matiasNon/darsr-grupo1` |
| Datos del proyecto | [`data/proyecto-grupo1.json`](data/proyecto-grupo1.json) |
| Tienda migrada a AWS | https://darsr-g1.academiafightclub.cl (certificado de Let's Encrypt; disponible mientras el AWS Academy Learner Lab está iniciado) |

## Módulos

| Página | Módulo | Qué hace |
|---|---|---|
| `index.html` | Panel de resumen | Activos, falencias, riesgos por nivel (inherente y residual), controles aplicados, avance de la migración, riesgos sobre el criterio, mapas de calor, priorización y lista de verificación de la entrega. |
| `alcance.html` | Alcance | Número de grupo, integrantes, URLs, alcance del SGSI, objetivos de la migración y criterio de aceptación (umbral numérico). Cambiar N reescribe `R-G1-XX`, `10.1.0.0/16`, `darsr_gN` y los nombres del repositorio y la URL. |
| `inventario.html` | Inventario | Activos con tipo, zona, dirección IP, servicio, clasificación de la información y responsable. |
| `identificacion.html` | Identificación | Amenazas y vulnerabilidades por activo, cada una con su evidencia (archivo y línea, script SQL o especificación). |
| `matriz.html` | Matriz de riesgos | `R = P × I` (escala 1–5), clasificación Bajo 1–5 / Medio 6–9 / Alto 10–16 / Crítico 17–25, mapa de calor 5×5, priorización automática, fuente de datos obligatoria por riesgo, exportación a CSV. |
| `tratamiento.html` | Tratamiento | Opción de tratamiento (mitigar, evitar, transferir, aceptar) y control por riesgo, con el catálogo completo del Anexo A de ISO/IEC 27001:2022 (93 controles) incluido y buscable. Exige control ISO a todo riesgo alto o crítico. |
| `migracion.html` | Migración | Etapas con estado y avance, arquitectura AWS (diagrama de la VPC), componentes, responsabilidad compartida y registro de evidencias. |
| `verificacion.html` | Verificación | Resultados de las pruebas, riesgo residual recalculado y comparación automática con el inherente y con el criterio de aceptación; los riesgos sobre el umbral exigen un nuevo tratamiento. |
| `politica.html` | Política | Política general (objetivo, alcance, roles, marco normativo, lineamientos, sanciones, ciclo de revisión) y políticas específicas on premise y on cloud, vinculadas a los riesgos que mitigan. |
| `documento.html` | Documento | Genera el documento técnico (secciones 0 a 9 de la pauta) y lo entrega como PDF desde «Generar PDF» → «Guardar como PDF». |

Todos los módulos comparten un único conjunto de datos. Se guarda en el `localStorage` del navegador (clave `darsr.proyecto`) y se exporta o importa como JSON con los botones **Exportar JSON** e **Importar JSON** de la barra superior. El archivo `data/proyecto-grupo1.json` es esa exportación (renómbralo con tu número de grupo).

## Caso precargado (TecnoNorte)

El sistema parte con los datos de las especificaciones técnicas y del código entregado por el docente:

- 12 activos de la infraestructura on premise (DMZ, LAN de usuarios, LAN de servidores).
- 16 falencias con evidencia (por ejemplo, inyección SQL en `web/index.php:3`, usuario de BD con `ALL PRIVILEGES` desde `%`, `admin.php` sin autenticación, `backup/config.php.bak` publicado, HTTP sin cifrado, BD en la DMZ).
- 20 riesgos `R-G1-XX`: 14 de la infraestructura on premise y 6 propios de la migración, cada uno con la fuente de datos que justifica P e I, tratamiento y controles del Anexo A.
- Plan de migración en 8 etapas, arquitectura AWS (VPC `10.1.0.0/16`, subred pública `10.1.1.0/24`, subred privada `10.1.2.0/24`), responsabilidad compartida, 20 pruebas de verificación (una o más por riesgo) y política general más dos específicas.
- Resultado de la migración real a AWS: 8 etapas completadas, 18 evidencias, 20 pruebas aprobadas y ningún riesgo residual sobre el criterio de aceptación (ver la sección siguiente).

**No se almacenan contraseñas** en el sistema ni en el JSON (ni las credenciales por defecto de la infraestructura ni la clave de la base de datos del repositorio de la tienda): las evidencias las describen sin reproducir su valor.

## Migración a AWS (`infra/`)

La migración se ejecutó en una cuenta **AWS Academy Learner Lab** (región `us-east-1`) con scripts de AWS CLI y SSH que se pueden repetir:

| Script | Etapa | Qué hace |
|---|---|---|
| `infra/01-red.sh` | E-02, E-03 | VPC `10.1.0.0/16`, subred pública `10.1.1.0/24`, subred privada `10.1.2.0/24`, Internet Gateway, tablas de rutas, endpoint S3 (la subred privada no tiene salida a Internet ni NAT) y Security Groups `sg-web` y `sg-db`. |
| `infra/02-servidores.sh` | E-04 | Dos EC2 `t3.micro` con Amazon Linux 2023, EBS gp3 cifrado, IMDSv2 obligatorio, clave SSH ed25519 e IP elástica solo para el servidor web. |
| `infra/03-despliegue.sh` | E-05, E-06 | MariaDB 10.11 en la subred privada, restauración de `darsr_g1`, usuario `tienda_app` con privilegios mínimos, respaldo diario; Apache + PHP 8.3 con HTTPS, HSTS y cabeceras, tienda corregida (`infra/tienda/`), credenciales fuera del código, panel admin con usuario y clave y SSH sin root ni contraseña. |
| `infra/04-registro.sh` | E-01, E-07 | CloudTrail multirregión con validación de integridad en un bucket S3 privado y cifrado, y presupuesto de AWS Budgets con aviso al 80 %. |
| `infra/05-verificacion.sh` | E-08 | Ejecuta las 20 pruebas (nmap desde Internet, curl, AWS CLI y comandos en los servidores) y escribe `evidencias/verificacion.log` y `evidencias/resultados.tsv`. |

Se ejecutan en orden (01 → 05). `01-red.sh` y `02-servidores.sh` se detienen si la red o los servidores del grupo ya existen, así que una segunda ejecución no duplica recursos ni sobrescribe el archivo de IDs ni la llave SSH; `03-despliegue.sh` reutiliza las claves ya generadas y `05-verificacion.sh` se puede repetir cuando se quiera. La tienda queda en `https://<DOMINIO>` si `DOMINIO` tiene un registro DNS A hacia la IP elástica.

Las claves (BD, panel admin, llave SSH) se generan en el momento y quedan **fuera del repositorio**; en el registro de pruebas se ocultan la IP de administración, el número de cuenta y los hashes. Las capturas de la tienda están en `evidencias/`.

En AWS Academy la cuenta root la administra AWS Academy y no se pueden crear usuarios IAM ni activar MFA en root: el acceso es por un rol federado con credenciales temporales y eso se documenta como control compensatorio (etapa E-01, riesgo R-G1-16). Las instancias se detienen al cerrar la sesión del laboratorio; la IP elástica se mantiene.

## Modificaciones respecto de la versión de la actividad práctica

La actividad práctica fue una matriz de riesgos de una sola página para el caso CoopAndes Digital. En esta evaluación el sistema se amplió y se rediseñó:

1. **Modelo de datos único.** Un solo objeto JSON (`darsr.proyecto`) reemplaza las claves sueltas de la versión anterior; incluye validación al importar.
2. **Nuevo caso.** Se reemplazó CoopAndes por TecnoNorte, con inventario, falencias y riesgos precargados desde las especificaciones y el código fuente de la tienda.
3. **Módulos nuevos:** Panel, Alcance (con criterio de aceptación numérico), Inventario con zona/servicio/clasificación/responsable, Identificación con evidencias, Tratamiento con el catálogo del Anexo A (93 controles), Migración con arquitectura AWS y responsabilidad compartida, Verificación con riesgo residual calculado y Política.
4. **Matriz de riesgos ampliada:** identificadores `R-G1-XX`, ámbito (on premise / migración), vínculo a hallazgos, fuente de datos obligatoria, priorización automática.
5. **Riesgo residual verificado:** el residual no se declara: se calcula a partir de pruebas aprobadas con su evidencia y se compara con el criterio de aceptación.
6. **Documento técnico:** el informe se genera automáticamente con la estructura mínima de la pauta (secciones 0 a 9).
7. **Número de grupo configurable:** al cambiarlo se actualizan en todo el proyecto los identificadores, la red AWS y los nombres de publicación.
8. **Diagramas.** Topología on premise por zonas (Inventario y sección 3 del documento) y diagrama de la VPC de AWS (Migración y sección 7 del documento), generados desde el mismo código.
9. **Verificación completa.** 20 pruebas, al menos una por riesgo `R-G1-XX`, para que todo riesgo pueda recalcularse como residual.
10. **Diagrama on premise genérico y editable.** Se dibuja a partir del inventario: una caja por zona, un nodo por activo (marcado «Mostrar en el diagrama») y las líneas de la lista de **Conexiones**. Sirve para cualquier red: se editan activos, zonas y conexiones en Inventario o se importa otro JSON. Los equipos se arrastran con el mouse o las flechas y la posición se guarda en el JSON (`posiciones`, `zonas`, `enlaces`). TecnoNorte es solo el caso precargado.
11. **Cabeceras de seguridad.** `_headers` (Cloudflare Pages) y una política CSP en cada página: sin recursos externos, sin marcos, sin formularios hacia afuera.
12. **Se retiraron** el importador de topologías CML, la auditoría de reglas de nube y el informe de la versión anterior, que correspondían a otra evaluación.

Se reutilizaron del sistema anterior el cálculo `R = P × I`, la matriz de calor, los componentes de tabla y formulario, el tema claro/oscuro y las pruebas automáticas.

## Publicación

1. Repositorio público de GitHub llamado `darsr-grupo1`, con commits de todos los integrantes.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → elegir el repositorio. *Framework preset*: None · *Build command*: vacío · *Output directory*: `/`. Nombre del proyecto `darsr-grupo1` → `darsr-grupo1.pages.dev`.
3. Cada `git push` a `main` redespliega el sitio.

## Ejecutar en local

```bash
python -m http.server 8766
# abrir http://127.0.0.1:8766/
```

## Accesibilidad y diseño

Interfaz responsiva, con navegación por teclado, foco visible, tema claro/oscuro y colores de nivel de riesgo con texto además del color. Reglas de impresión para que el PDF no corte tablas, mapas de calor ni títulos.
