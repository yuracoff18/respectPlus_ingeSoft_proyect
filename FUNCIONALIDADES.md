# Funcionalidades de Respect+

Catálogo de funcionalidades implementadas en el código del proyecto, revisado el **27 de noviembre de 2026**.

Respect+ es una plataforma social para la comunidad gamer. Combina perfiles de jugadores, cuentas de empresas y sponsors, relaciones sociales, publicaciones, equipos, torneos, consulta de rangos externos y administración de reportes.

La disponibilidad de una consulta de rangos depende de la configuración y respuesta de su proveedor. Este documento describe lo implementado; no garantiza que las APIs externas estén disponibles en todo momento.

## Índice

1. [Tipos de usuario y perfiles](#1-tipos-de-usuario-y-perfiles)
2. [Página de presentación y navegación](#2-página-de-presentación-y-navegación)
3. [Registro, acceso y sesiones](#3-registro-acceso-y-sesiones)
4. [Perfiles y búsqueda de jugadores](#4-perfiles-y-búsqueda-de-jugadores)
5. [Seguimiento y conexiones](#5-seguimiento-y-conexiones)
6. [Comunidad](#6-comunidad)
7. [Publicaciones e interacciones](#7-publicaciones-e-interacciones)
8. [Equipos](#8-equipos)
9. [Empresas y sponsors](#9-empresas-y-sponsors)
10. [Torneos](#10-torneos)
11. [Cuentas de juego y rangos](#11-cuentas-de-juego-y-rangos)
12. [Reportes](#12-reportes)
13. [Administración y moderación](#13-administración-y-moderación)
14. [Seguridad y privacidad](#14-seguridad-y-privacidad)
15. [Persistencia, Docker y mantenimiento](#15-persistencia-docker-y-mantenimiento)
16. [Pantallas y API](#16-pantallas-y-api)
17. [Pruebas y herramientas de comprobación](#17-pruebas-y-herramientas-de-comprobación)
18. [Límites y funcionalidades no implementadas](#18-límites-y-funcionalidades-no-implementadas)

## 1. Tipos de usuario y perfiles

| Actor | Funcionalidades principales |
| --- | --- |
| Visitante | Consultar la landing, explorar la comunidad y ver perfiles públicos, equipos, empresas y torneos. Registrarse o iniciar sesión para realizar acciones que requieren cuenta. |
| Jugador | Mantener su perfil, seguir jugadores, enviar y responder solicitudes de conexión, publicar, comentar, reaccionar, crear o integrar equipos, organizar o participar en torneos y consultar sus rangos. |
| Empresa / sponsor | Tener sus propias credenciales y perfil de organización, publicar con su identidad, seguir jugadores, vincular equipos y organizar torneos. |
| Administrador | Acceder al panel de moderación, revisar reportes y evidencia, suspender o restablecer perfiles y crear otros administradores. |

El tipo de cuenta y el rol de administración se gestionan por separado. El registro público permite elegir **Jugador** o **Empresa / sponsor**, pero no permite obtener permisos de administrador.

Los equipos tienen un perfil colectivo administrado por un capitán. No disponen de credenciales de inicio de sesión independientes: sus integrantes acceden con sus propias cuentas.

## 2. Página de presentación y navegación

- Landing con identidad visual gamer, tonos oscuros y acentos rojos y rosados moderados.
- Imagen principal, presentación de la plataforma y accesos al registro y los torneos.
- Animaciones de entrada, elementos decorativos y aparición de secciones al desplazarse.
- Respeto de la preferencia del navegador para reducir animaciones.
- Vista de torneos existentes, con un filtro por juego y acceso al detalle.
- Secciones que explican los perfiles, la comunidad y la participación en competencias.
- Mensajes de carga, error y ausencia de contenido cuando todavía no hay torneos.
- Barra de navegación con iconos para Comunidad, Torneos, Jugadores, Equipos y Sponsors.
- Acceso al perfil propio, a la empresa o al panel de administración según la cuenta.
- Menú adaptado a pantallas pequeñas y opción de cerrar sesión.
- Diseño adaptable a escritorio y móvil.
- Avatares con iniciales y color, botones con etiquetas accesibles y navegación por teclado.
- Formularios en ventanas de diálogo cuando corresponde, con cierre mediante Escape y control del foco.
- Páginas para errores y rutas no encontradas, además de mensajes para reintentar consultas.

Los perfiles públicos de jugadores, equipos y empresas tienen páginas propias; no dependen de un popup para consultar su información.

## 3. Registro, acceso y sesiones

### Registro de jugadores

- Crear una cuenta con nombre o alias, usuario, correo electrónico y contraseña.
- Registrarse sin pertenecer a un equipo ni crear un squad.
- Validar el formato del usuario y del correo.
- Evitar usuarios y correos duplicados y reservar el nombre de administración configurado.
- Iniciar sesión automáticamente después del registro.
- Crear el perfil con Valorant seleccionado inicialmente; los juegos preferidos se pueden modificar después.

### Registro de empresas

- Seleccionar **Empresa / sponsor** en el formulario de registro.
- Crear credenciales propias con nombre de empresa, usuario, correo y contraseña.
- Crear automáticamente el perfil de organización vinculado a esa cuenta.
- Completar posteriormente la descripción, los juegos de interés, el sitio web y los equipos vinculados.
- Registrarse sin tener equipos vinculados.

### Acceso y sesión

- Iniciar sesión mediante usuario o correo electrónico y contraseña.
- Recuperar la sesión al abrir o recargar la aplicación.
- Cerrar sesión e invalidar la sesión utilizada.
- Mantener sesiones con una duración configurada de siete días.
- Bloquear el inicio de sesión y las acciones autenticadas de cuentas suspendidas.
- Actualizar el estado de la cuenta al recuperar el foco y cada 30 segundos mientras la pestaña está visible.
- Solicitar autenticación al intentar una acción protegida desde una visita anónima.

## 4. Perfiles y búsqueda de jugadores

### Perfil del jugador

- Mostrar nombre o alias, usuario, presentación, biografía, país y avatar con iniciales.
- Indicar si busca equipo o nuevos compañeros.
- Seleccionar juegos preferidos y un juego principal.
- Agrupar cada juego con su rango actual y, cuando exista, su pico de rango.
- Mostrar el número de conexiones y ofrecer acciones de seguir y conectar a otros jugadores.
- Consultar publicaciones, equipos, torneos y organizaciones vinculadas al jugador.
- Identificar torneos donde el jugador es organizador, participante individual o integrante de una plantilla inscrita desde su perfil público.
- Acceder al perfil mediante su identificador o nombre de usuario.

### Perfil propio

- Editar nombre, país, presentación, biografía, juegos y disponibilidad para buscar equipo.
- Consultar publicaciones propias y torneos asociados al perfil.
- Consultar equipos propios o de los que forma parte y sponsors anteriores que administra.
- Ver las conexiones de su red y acceder a sus perfiles.
- Gestionar solicitudes de conexión recibidas y enviadas.
- Configurar, consultar y desvincular cuentas de juego.
- Acceder a la versión pública del perfil.

### Directorio de jugadores

- Buscar por nombre, usuario o texto de presentación.
- Filtrar por juego preferido y rango del juego seleccionado.
- Mostrar únicamente jugadores que buscan equipo.
- Mostrar únicamente las conexiones del usuario autenticado.
- Consultar tarjetas de jugadores con información resumida y botones de seguimiento y conexión.

Las cuentas de empresa y los administradores no se presentan como jugadores en el directorio público. Los rangos no se editan manualmente desde el perfil.

## 5. Seguimiento y conexiones

### Seguir a un jugador

- Seguir a otro jugador sin necesitar su aprobación.
- Dejar de seguirlo cuando se desee.
- Mostrar el estado **Seguir / Siguiendo**.
- Incluir sus publicaciones en Inicio y en el filtro Seguidos de Explorar.
- Permitir que una empresa siga a jugadores.
- Evitar seguimientos duplicados y el seguimiento de uno mismo.

### Conexión mediante solicitud

- Enviar una solicitud de conexión a otro jugador.
- Mantener la solicitud pendiente sin añadir a los usuarios como conectados.
- Aceptar o rechazar una solicitud recibida.
- Cancelar una solicitud enviada.
- Crear la conexión mutua únicamente cuando el destinatario acepta.
- Mostrar el estado de conexión y permitir desconectar.
- Impedir que el remitente acepte su propia solicitud o que un tercero responda por otra persona.
- Evitar que dos solicitudes simultáneas en sentidos opuestos se interpreten como una aceptación automática.
- Evitar solicitudes duplicadas y solicitudes dirigidas a uno mismo.

### Independencia y privacidad

- Seguir a alguien no envía una solicitud de conexión.
- Aceptar una conexión no activa automáticamente el seguimiento.
- Dejar de seguir no elimina una conexión aceptada.
- Desconectar no elimina un seguimiento que siga activo.
- Las conexiones de amistad nuevas se establecen entre cuentas de jugadores.
- Las listas de seguimiento y las solicitudes recibidas o enviadas solo se entregan al titular de la cuenta.
- Las conexiones anteriores a la introducción del sistema de solicitudes se conservan.

## 6. Comunidad

### Inicio

- Mostrar publicaciones de los jugadores que sigue el usuario.
- Mostrar publicaciones de sus conexiones aceptadas.
- Mostrar sus propias publicaciones, incluidas las realizadas con una identidad que administra.
- Evitar publicaciones duplicadas cuando un jugador pertenece a los grupos Seguidos y Conexiones.
- Excluir a los demás autores del inicio personal.
- Ofrecer el formulario de publicación y actualización manual del contenido.
- Mostrar una invitación a seguir jugadores, conectar o publicar cuando el inicio está vacío.
- Pedir inicio de sesión para consultar un inicio personalizado.

### Explorar

- Mostrar publicaciones públicas de toda la comunidad: jugadores, equipos y empresas.
- Buscar por texto de la publicación.
- Filtrar por juego o por la categoría General.
- Elegir **Todo**, **Seguidos** o **Conexiones**.
- Combinar búsqueda, juego y grupo de autores.
- Permitir la exploración general sin iniciar sesión.
- Solicitar autenticación para los filtros personales Seguidos y Conexiones.
- Conservar separados los filtros de Explorar y el contenido de Inicio.

Los filtros Seguidos y Conexiones seleccionan publicaciones hechas con identidad de jugador. Una publicación de un equipo no se convierte en una publicación personal por el hecho de que su capitán sea un jugador seguido.

### Solicitudes y descubrimiento

- Apartado de solicitudes recibidas y enviadas, con aceptación, rechazo y cancelación.
- Botón para actualizar las solicitudes inmediatamente.
- Resumen del perfil propio, número de seguidos y conexiones.
- Recomendaciones de jugadores en **Talento en tu radar**, con acciones sociales.
- Accesos a los directorios de jugadores y torneos.
- Navegación con iconos de Inicio, lupa de Explorar y Solicitudes, también disponible en móvil.
- Botones de acción distribuidos para evitar solapamientos en tarjetas estrechas.

## 7. Publicaciones e interacciones

- Crear publicaciones de texto de hasta 2.000 caracteres, con contador en el formulario.
- Asociar la publicación con un juego disponible o con General.
- Mostrar fecha, autor visible, juego y contenido.
- Publicar como jugador o como un equipo o sponsor que administra el usuario, según sus permisos.
- Publicar automáticamente con identidad de empresa cuando se utiliza una cuenta de empresa.
- Impedir la publicación en nombre de equipos o empresas ajenos.
- Consultar publicaciones desde Comunidad y desde los perfiles correspondientes.
- Ordenar el listado por fecha de publicación, con las más recientes primero.
- Dar o retirar una reacción **Respect**.
- Mostrar los recuentos de reacciones y comentarios.
- Abrir los comentarios de una publicación y añadir comentarios de texto.
- Mostrar la identidad y el enlace al perfil del autor de cada comentario, incluida la identidad de empresa.
- Reportar publicaciones para revisión administrativa.
- Ocultar del contenido público las publicaciones de perfiles o entidades suspendidos.

## 8. Equipos

### Creación y perfil

- Crear un equipo desde una cuenta de jugador y convertirse en su capitán.
- Definir nombre, tag, presentación, historia, país, juegos preferidos y juego de competencia.
- Configurar una plantilla máxima de entre 2 y 16 integrantes.
- Activar o desactivar la recepción de solicitudes de jugadores.
- Consultar un perfil público propio del equipo.
- Mostrar capitán, integrantes, cupos, juegos, disponibilidad de reclutamiento, torneos y sponsors vinculados.
- Editar los datos del equipo desde la cuenta del capitán.

### Gestión de integrantes

- Solicitar el ingreso a un equipo.
- Consultar si el usuario es integrante o tiene una solicitud pendiente.
- Permitir al capitán revisar, aceptar o rechazar solicitudes de ingreso.
- Evitar solicitudes duplicadas, el ingreso a equipos cerrados y la superación de cupos.
- Retirar integrantes mediante el capitán o permitir que un jugador abandone el equipo.
- Impedir que el capitán se retire de su propio equipo mediante la operación de salida.
- Impedir que una cuenta de empresa ocupe el lugar de un jugador en una plantilla.

### Juegos, rangos y búsqueda

- Mostrar el juego de competencia del equipo y el rango correspondiente de cada integrante.
- Cambiar el juego mostrado en la plantilla para consultar los otros juegos preferidos del equipo.
- Buscar equipos por nombre, tag o presentación.
- Filtrar por juego, rango y recepción de solicitudes.
- Filtrar los equipos a los que pertenece el usuario mediante **Mis equipos**.
- Considerar que un equipo coincide con un rango cuando al menos uno de sus integrantes coincide para el juego consultado; no se calcula un rango promedio del equipo.

### Protección de la plantilla en torneos

- Bloquear cambios de integrantes mientras el equipo participa en un torneo abierto o en juego.
- Impedir aceptar nuevos integrantes, expulsarlos o abandonar el equipo durante ese bloqueo.
- Evitar reducir la capacidad por debajo del número de integrantes actuales.
- Evitar eliminar de las preferencias un juego utilizado por un torneo activo del equipo.
- Permitir volver a modificar la plantilla cuando termina su participación en torneos activos o se retira del torneo abierto.

## 9. Empresas y sponsors

- Registrarse como cuenta independiente de empresa, con usuario, correo y contraseña propios.
- Acceder a **Mi empresa** desde la navegación.
- Crear el perfil de organización durante el registro y editarlo posteriormente.
- Mostrar nombre, presentación, descripción, país, juegos de interés y sitio web.
- Validar que el sitio web utilice una dirección HTTP o HTTPS válida.
- Vincular o desvincular equipos existentes desde la edición de la empresa.
- Registrar esos vínculos como relaciones declaradas por la organización.
- Mostrar los equipos vinculados, publicaciones de empresa y torneos organizados por la cuenta.
- Mantener sincronizados el nombre y los datos de presentación del perfil de empresa y de la identidad de su cuenta.
- Buscar sponsors por nombre o presentación y filtrarlos por juego.
- Seguir a jugadores y consultar sus publicaciones en el inicio personal.
- Organizar torneos y publicar con identidad de empresa.
- Conservar la edición de perfiles de sponsor anteriores mediante su propietario original.

Una empresa no aparece en el directorio de jugadores, no utiliza rangos personales y no se inscribe como jugador en equipos o torneos. Los nuevos sponsors se crean mediante el registro de empresa, no como un perfil adicional creado desde una cuenta personal.

## 10. Torneos

### Creación y exploración

- Crear torneos individuales o por equipos desde una cuenta autenticada.
- Permitir que una empresa actúe como organizadora.
- Definir título, juego, descripción, premio anunciado, región, fecha futura y modalidad.
- Configurar 4, 8, 16, 32 o 64 cupos de jugadores o equipos, según la modalidad.
- Configurar torneos por equipos con plantillas de entre 2 y 10 jugadores.
- Mostrar el juego explícitamente en las tarjetas y en el detalle del torneo.
- Consultar modalidad, cupos ocupados, fecha, premio y estado.
- Buscar por título y filtrar por juego, modalidad y estado.
- Filtrar **Mis torneos** en el directorio para ver los organizados por la cuenta.
- Acceder a la página del organizador y a los perfiles de los participantes.
- Presentar fechas y horarios del detalle en la zona de Bogotá.

### Inscripciones

- Inscribirse y retirarse de torneos individuales mientras las inscripciones estén abiertas.
- Inscribir o retirar un equipo mediante su capitán.
- Seleccionar la plantilla concreta que representará al equipo.
- Exigir el número de integrantes definido por el torneo.
- Comprobar que los integrantes seleccionados sean distintos, estén activos y pertenezcan al equipo.
- Exigir que el juego del torneo figure entre los juegos preferidos del equipo.
- Impedir que un mismo jugador represente a dos equipos en el mismo torneo.
- Evitar inscripciones repetidas, cupos excedidos, inscripciones fuera de fecha o en competencias cerradas.
- Impedir que una cuenta de empresa se inscriba como participante.

### Desarrollo de la competencia

- Estados **Inscripciones abiertas**, **En juego** y **Finalizado**.
- Inicio manual por el organizador cuando existen al menos dos participantes o equipos.
- Cierre de inscripciones al comenzar el torneo.
- Revisión de las plantillas inscritas antes de iniciar un torneo por equipos.
- Sorteo de participantes y generación de llaves de eliminación directa.
- Generación de rondas hasta la final y pases automáticos cuando la cantidad de inscritos no completa la llave.
- Registro manual de marcadores por el organizador.
- Validación de resultados enteros entre 0 y 999 y rechazo de empates.
- Impedir el registro de resultados en enfrentamientos sin participantes, no disponibles o ya cerrados.
- Avance automático del ganador a la siguiente ronda.
- Presentación del campeón y finalización automática al resolverse la final.
- Actualización manual de las llaves desde la pantalla del torneo.

Los encuentros se juegan fuera de Respect+. La aplicación administra inscripciones, llaves y resultados registrados; no ejecuta el videojuego ni distribuye premios.

## 11. Cuentas de juego y rangos

### Funciones comunes

- Seleccionar el juego que se desea configurar desde **Mi perfil → Cuentas de juego**.
- Exigir que el juego forme parte de las preferencias del jugador.
- Introducir el identificador de la cuenta y, según el juego, región, plataforma o cola competitiva.
- Solicitar consentimiento para consultar y mostrar estadísticas.
- Consultar el rango actual y el pico cuando la fuente lo proporciona.
- Mostrar proveedor, fecha de sincronización, cola, puntos y notas cuando esos datos están disponibles.
- Identificar estados de sincronización, falta de clasificación, errores, ausencia de configuración o datos anteriores.
- Limitar a una consulta por minuto para cada combinación de jugador y juego.
- Conservar el último rango de la misma cuenta y cola cuando falla una consulta y marcarlo como anterior.
- Evitar reutilizar el rango previo al cambiar de cuenta, región, plataforma o cola.
- Desvincular la cuenta de un juego y retirar sus datos de rango del perfil.
- Consultar qué proveedores admite la plataforma y si tienen configuración disponible en el servidor.
- Mantener las claves externas en el backend y evitar que los rangos se introduzcan manualmente.

### Integraciones implementadas

| Juego | Fuente o conector | Información disponible y condiciones |
| --- | --- | --- |
| League of Legends | Riot Account-V1 y League-V4 | Resuelve el Riot ID y consulta rango actual y puntos para Solo/Duo o Flex. No obtiene pico histórico. Requiere clave de Riot. |
| Valorant | HenrikDev MMR v3 | Consulta rango actual, puntos RR y pico del proveedor, por región y plataforma PC o consola. Requiere una clave de HenrikDev. |
| Counter-Strike 2: Steam | Steam Web API | Consulta la identidad pública mediante SteamID64. Este conector no entrega rango Premier ni pico. |
| Counter-Strike 2: FACEIT | FACEIT Data API | Consulta nivel y Elo propios de FACEIT; se etiquetan como tales y no como rango Premier. Requiere su propia clave. |
| Fortnite | Osirion | Consulta la cuenta por nombre de Epic o identificador y muestra rango actual y máximo de la temporada vigente para Battle Royale o Cero construcción. |
| Rocket League | Sin conector activo de rangos | Puede seleccionarse como juego preferido y utilizarse en publicaciones, equipos y torneos, pero no tiene sincronización real de rangos implementada. |
| EA Sports FC | Sin conector activo de rangos | Puede seleccionarse en las funciones generales; la consulta de rangos queda pendiente de acceso a un proveedor autorizado. |

El catálogo general de juegos es: **Valorant, League of Legends, Counter-Strike 2, Rocket League, Fortnite y EA Sports FC**.

La aplicación limita las consultas de Riot a 20 por segundo y 100 cada dos minutos; las de HenrikDev, a 30 por minuto de forma compartida. Los límites locales corresponden al único proceso de backend configurado en Docker.

La API adicional de Fortnite suministrada durante el desarrollo dispone de configuración de credencial y un script de diagnóstico. No es la fuente utilizada por el perfil: el conector de rangos implementado utiliza Osirion. Su descripción y requisitos están en [Integraciones de rangos](docs/rank-integrations.md).

La declaración de una cuenta no verifica su propiedad mediante OAuth ni pide la contraseña de Riot, Steam o Epic. La presencia de una clave configurada tampoco garantiza que el proveedor acepte las consultas.

## 12. Reportes

- Reportar perfiles de jugadores, equipos y empresas.
- Reportar una publicación y asociarla con su identidad de publicación.
- Clasificar el reporte como acoso, odio, spam, suplantación, trampas u otro motivo.
- Escribir una explicación de entre 10 y 1.500 caracteres.
- Guardar fecha, motivo, categoría, perfil afectado e identidad interna del reportante.
- Conservar una copia del contenido de la publicación como evidencia del reporte.
- Comprobar que la publicación corresponde al perfil que se está reportando.
- Impedir reportes sobre el propio perfil o sobre entidades administradas por el reportante.
- Permitir un único reporte pendiente por reportante y perfil afectado.
- Devolver una confirmación de envío para revisión.
- Mantener privados los datos de los reportantes frente a usuarios generales.

Reportar una publicación de un equipo o una empresa genera un reporte sobre esa entidad, no sobre una identidad de jugador elegida arbitrariamente.

## 13. Administración y moderación

### Acceso y resumen

- Acceso exclusivo para cuentas con rol administrador, validado tanto en las pantallas como en la API.
- Mostrar el apartado Administración en la navegación de los administradores.
- Consultar recuentos de jugadores, equipos, empresas, administradores y casos pendientes.
- Mantener separados los recuentos de jugadores y cuentas de empresa.

### Revisión de casos

- Listar perfiles con **más de cinco reportes pendientes**, equivalentes a un mínimo de seis reportantes distintos por la restricción de duplicados.
- Filtrar casos por jugador, equipo o empresa.
- Consultar la bandeja pendiente y el historial de casos.
- Abrir el detalle de un perfil reportado.
- Revisar motivos, categorías, fechas, estados y nombres de los reportantes.
- Leer las copias de las publicaciones reportadas y acceder al enlace de la publicación cuando corresponde.
- Consultar el historial de decisiones del caso.
- Actualizar la evidencia y los recuentos antes de decidir.
- Validar los reportes seleccionados para evitar decidir sobre un caso que cambió durante la revisión.

### Decisiones y suspensión

- Suspender un perfil con una justificación escrita.
- Descartar los reportes revisados cuando no se justifica una suspensión.
- Restablecer el acceso a un perfil suspendido con una nueva justificación.
- Registrar administrador responsable, fecha, decisión, motivo y reportes afectados.
- Marcar los reportes revisados como aceptados o descartados, conservando la evidencia.
- Revocar las sesiones de un jugador suspendido y bloquear nuevos accesos.
- Revocar el acceso de una empresa con cuenta propia cuando se suspende su perfil.
- Ocultar perfiles suspendidos y su contenido público asociado.
- Conservar la cuenta personal del propietario cuando se suspende un equipo o un sponsor anterior administrado por un jugador.

Superar el umbral de reportes abre la posibilidad de revisión; no produce un baneo automático.

### Gestión de administradores

- Listar las cuentas administradoras existentes.
- Crear otro administrador únicamente desde una sesión administradora.
- Generar una contraseña aleatoria desde el formulario y mostrarla u ocultarla.
- Exigir contraseñas administrativas de 20 a 128 caracteres, con mayúsculas, minúsculas, números y símbolos.
- Conservar la sesión del administrador que crea la nueva cuenta.
- Registrar la creación en el historial de acciones administrativas.

## 14. Seguridad y privacidad

- Derivar las contraseñas con scrypt y una sal individual; no guardarlas en texto plano.
- Utilizar tokens de sesión aleatorios y almacenar su hash en la base de datos.
- Utilizar cookies HttpOnly con SameSite=Lax y opción Secure configurable.
- Aplicar expiración de sesiones y eliminación de registros expirados.
- Limitar conjuntamente registro e inicio de sesión a 30 intentos por cinco minutos por dirección identificada por el backend.
- Restringir los orígenes permitidos y rechazar operaciones de escritura con un origen no autorizado cuando se envía ese encabezado.
- Incluir validación de formularios y de datos en el backend.
- Verificar propiedad y permisos para editar perfiles, gestionar equipos, publicar como entidades y administrar torneos.
- Impedir obtener permisos administrativos desde el registro público.
- Separar las vistas públicas de los datos privados de una cuenta.
- Evitar exponer contraseñas, hashes, claves de proveedores o sesiones en los perfiles públicos.
- Mantener privadas las listas de seguimiento y solicitudes.
- Calcular los feeds personales a partir de la sesión autenticada.
- Evitar reenviar las credenciales de APIs de rangos mediante redirecciones HTTP.
- Mostrar errores de proveedores sin incluir sus claves.

## 15. Persistencia, Docker y mantenimiento

### Datos almacenados

La plataforma conserva cuentas, perfiles, relaciones sociales, sesiones, publicaciones, comentarios, reacciones, equipos, empresas, torneos, vinculaciones de juego, rangos consultados, reportes y decisiones administrativas.

En MongoDB se utilizan las colecciones principales `users`, `sessions`, `posts`, `teams`, `sponsors`, `tournaments`, `game_accounts`, `reports` y `moderation_actions`. El seguimiento y las solicitudes se guardan en los documentos de usuario.

### Ejecución y persistencia

- Frontend con Next.js y React, backend con FastAPI y base MongoDB.
- Backend organizado como monolito modular con controladores, servicios, repositorios y esquemas.
- Docker Compose para levantar frontend, backend y MongoDB.
- Comprobaciones de salud y reinicio de servicios configurados.
- Puertos y credenciales configurables mediante variables de entorno.
- Almacenamiento persistente de MongoDB en el volumen `mongo_data`, montado en `/data/db`.
- Nombre de volumen `respectplus_mongo_data` con el nombre de proyecto de Compose predeterminado.
- Conservación de datos al reiniciar o reconstruir contenedores mientras se conserva el volumen.
- Alternativa SQLite persistente para desarrollo cuando MongoDB no está configurado.
- Endpoint de estado que comprueba la base e indica si se utiliza MongoDB o SQLite.

### Administrador inicial y mantenimiento

- Crear el primer administrador con los valores `BOOTSTRAP_ADMIN_*` del servidor cuando no existe otro.
- Generar la configuración inicial y una contraseña fuerte mediante `scripts/prepare_admin_env.py`.
- Conservar al administrador y su contraseña al reiniciar si ya existe uno.
- Evitar crear automáticamente usuarios, publicaciones, equipos o torneos de demostración.
- Configurar claves de proveedores mediante un helper que no las muestra en la salida.
- Disponer de un comando de limpieza explícita que elimina datos de aplicación y recrea el administrador; no se ejecuta al arrancar normalmente.

Borrar el volumen elimina también las cuentas y su contenido. Si se conserva `Docker/.env`, al iniciar de nuevo el backend se puede crear un administrador nuevo con las credenciales configuradas. Esto no restaura los demás usuarios, reportes o publicaciones ni equivale a recuperar la base anterior.

## 16. Pantallas y API

### Pantallas principales

| Ruta | Función |
| --- | --- |
| `/` | Landing, presentación y torneos destacados. |
| `/comunidad` | Inicio, Explorar, publicaciones y solicitudes de conexión. |
| `/jugadores` | Directorio y filtros de jugadores. |
| `/jugadores/[id]` | Perfil público de un jugador, mediante identificador o usuario. |
| `/perfil` | Espacio propio del jugador; muestra el perfil de organización si se accede con una empresa y un acceso al panel si la cuenta es administradora. |
| `/equipos` | Directorio y creación de equipos. |
| `/equipos/[id]` | Perfil del equipo, plantilla, solicitudes y competencias. |
| `/sponsors` | Directorio de empresas y acceso a su registro. |
| `/sponsors/[id]` | Perfil, edición autorizada y actividad de la empresa. |
| `/torneos` | Directorio, filtros y creación de torneos. |
| `/torneos/[id]` | Inscripción, participantes, plantillas, llaves y resultados. |
| `/admin` | Resumen, bandeja de casos y gestión de administradores. |
| `/admin/casos/[kind]/[id]` | Evidencia, decisiones e historial de un caso. |

### Servicios de la API

| Grupo | Funciones expuestas |
| --- | --- |
| `/api/auth` | Registro, inicio de sesión, consulta de la cuenta actual y cierre de sesión. |
| `/api/users` | Directorio y perfiles; edición propia, seguimiento y solicitudes de conexión. |
| `/api/posts` | Listados generales o personales, publicación, reacciones y comentarios. |
| `/api/teams` | Equipos, edición, estado de pertenencia, solicitudes y retirada de integrantes. |
| `/api/sponsors` | Directorio, perfiles y edición autorizada de empresas. El alta nueva se realiza mediante el registro de cuenta. |
| `/api/tournaments` | Torneos, inscripción y retirada, inicio y resultados de enfrentamientos. |
| `/api/game-accounts` | Proveedores disponibles, sincronización y desvinculación de cuentas de juego. |
| `/api/reports` | Envío de reportes de perfiles y publicaciones. |
| `/api/admin` | Resumen, administradores, casos, decisiones y restablecimiento de perfiles. |
| `/api/health` | Estado de la aplicación y comprobación de la base de datos. |

El backend ofrece documentación interactiva de su API en `http://localhost:8000/docs` al ejecutarse con la configuración local predeterminada. El frontend utiliza una ruta de proxy para comunicarse con el backend.

## 17. Pruebas y herramientas de comprobación

- Suite de 20 pruebas de backend que cubre autenticación, permisos, privacidad, perfiles, empresas, solicitudes sociales, seguimiento, feeds, torneos, moderación, arranque administrativo y adaptadores de rangos.
- Suite de seis pruebas de navegador con flujos de registro, perfiles, equipos, empresas, administración y comunidad.
- Comprobación de pantallas móviles y de ausencia de desbordamiento horizontal en los escenarios cubiertos.
- Compilación de producción del frontend y comprobación de TypeScript.
- Pruebas del backend con bases temporales independientes.
- Helper `scripts/run_isolated_e2e.py` que levanta servidores y SQLite desechables para las pruebas de navegador, sin cargar claves externas.
- Scripts de comprobación de acceso a proveedores que muestran resultados sin revelar credenciales.
- Herramienta de diagnóstico adicional para el endpoint de Fortnite suministrado.

Estas comprobaciones validan los escenarios programados; no constituyen una garantía de disponibilidad de servicios externos ni sustituyen una copia de seguridad.

## 18. Límites y funcionalidades no implementadas

Para interpretar el alcance actual, estas capacidades **no están implementadas** o no están disponibles como función completa:

- Mensajería privada, chat de voz o videollamadas.
- Notificaciones push, avisos por correo o entrega de solicitudes mediante WebSockets. Las solicitudes utilizan actualización periódica y manual.
- Recuperación de contraseña, verificación del correo, autenticación de dos factores o inicio de sesión social mediante OAuth.
- Verificación de propiedad de las cuentas de juego.
- Subida de fotografías de perfil, portadas o archivos multimedia en publicaciones y comentarios.
- Edición y eliminación de publicaciones o comentarios desde la interfaz actual.
- Eliminación de cuentas o equipos y transferencia del rol de capitán mediante un flujo público de la aplicación.
- Edición, cancelación o eliminación de torneos mediante un flujo de gestión completo.
- Inicio programado automático de torneos, sincronización de partidas en vivo o lectura automática de sus resultados desde los videojuegos.
- Códigos de salas de torneo de Riot, arbitraje de disputas y sistemas de detección de trampas.
- Validación automática de un rango mínimo para admitir participantes en un torneo.
- Cobro de inscripciones, pagos, billeteras, contratos o entrega automática de premios y patrocinios.
- Verificación comercial de las empresas o confirmación externa de los vínculos entre sponsors y equipos.
- Sincronización real de rangos para Rocket League o EA Sports FC.
- Obtención del rango Premier de CS2 mediante el conector Steam, o del pico histórico de LoL mediante su conector actual.
- Copias de seguridad automáticas y recuperación integral de una base eliminada.
- Coordinación distribuida para ejecutar varias réplicas del backend; las operaciones compartidas están preparadas para el único proceso configurado actualmente.

## Documentación relacionada

- [README: instalación, arquitectura y ejecución](README.md).
- [Integraciones de rangos: fuentes, requisitos y limitaciones](docs/rank-integrations.md).
- [Docker Compose](Docker/docker-compose.yml).
- [Módulos del backend](respect-backend/modules/).
- [Pantallas del frontend](respect-frontend/app/).
