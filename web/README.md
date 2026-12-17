# LogisTank Web 2.0.0 — candidata

Base: repositorio `Frankyx1991/logistank`, ZIP aportado, commit `1ca628a5fe94bc60ac4d51d5e9ed5eb95a2af878`. Referencia Android: `LogisTank_2_0_0_Android_candidata.zip`. Contrato de servidor: `LogisTank_1_9_0_AppsScript/CONTRATO_API.md`, protocolo 1.

## Instalación / publicación

1. Conserva el ZIP original y descomprime el nuevo paquete.
2. En GitHub, abre `Frankyx1991/logistank`, rama `main`, y usa **Add file → Upload files**. Sube `index.html`, `sw.js` y la carpeta `web/` completa en la raíz existente. No subas la carpeta contenedora como subcarpeta. Los archivos `tests/` y `LEEME.txt` son documentación/pruebas opcionales. No hay que eliminar archivos anteriores para que funcione; `web/logistank-v1.8.css` ya no se usa.
3. Confirma los cambios (idealmente en una rama de revisión primero). GitHub Pages debe publicar el contenido raíz de la rama configurada. Abre la web con conexión, inicia sesión y espera a que el estado de sincronización confirme la primera descarga. Para funcionamiento offline después de recargar o cerrar la pestaña, el service worker tiene que haber terminado su primera instalación.

No se ha cambiado la URL `/exec`, ni se ha creado una implementación nueva de Google Apps Script, ni se ha modificado la base de datos real. Esta web requiere el Apps Script con `syncData` y `syncRecordMutation` ya instalado. No publiques contraseñas, tokens, exportaciones de usuarios ni datos de gasolineras en GitHub.

## Funciones

- IndexedDB como almacenamiento de las cuatro colecciones oficiales por cuenta. Lecturas sin red tras la primera sincronización. El service worker guarda solo la interfaz pública y sus recursos estáticos, no respuestas autenticadas. Bootstrap 5.3.6 local con licencia MIT; los iconos emplean glifos del sistema para no depender de una fuente remota.
- `syncData`: descarga inicial, actualizaciones incrementales por revisión, eliminaciones y metadatos de cisterna. Las respuestas incorrectas no vacían las listas. Revisión por registro opaca. Transacción IndexedDB para consolidación y manifiesto.
- Comprobación automática aproximadamente cada 30 segundos mientras la pestaña está visible; sin solapamiento en una pestaña, reintento con espera creciente, refresco al recuperar red/visibilidad y botón manual. Web Locks evita ciclos simultáneos de varias pestañas en navegadores compatibles. Los navegadores pueden suspender las pestañas inactivas.
- Cambios de gasolineras y clientes: cola durable con UUID, revisión base capturada al abrir el editor, estados de confirmación y conflictos. El administrador publica; el conductor conserva el flujo de aprobación del servidor; invitados no escriben. Las modificaciones no confirmadas no alteran las listas oficiales. Los borradores conflictivos pueden consultarse en Cambios locales y no se reenvían con un UUID nuevo automáticamente.
- Cisternas por cuenta: `syncTankers`, cola de altas, edición, selección y baja, capacidades enteras, sincronización entre dispositivos autorizados. Se intenta importar una vez los perfiles locales de la versión antigua si la clave de cuenta es inequívoca; el servidor conserva las coincidencias remotas. La copia antigua se deja como respaldo. El servidor conserva la política de último cambio confirmado para cisternas, no el control de conflictos de gasolineras/rutas.
- Espejo de descarga `BOTH`: esquema compartido, coordenadas con signo según lado, selector en el editor, visor y planificador. Si una ficha histórica tiene ambos esquemas independientes, se conservan ambos en lugar de fusionarlos o eliminar datos.
- Cabecera y lista se desplazan juntas, tarjetas compactas, buscador, marcas, contador, accesos a Códigos, Rutas y Cisternas, cisterna activa y botón de volver arriba. Ajustes, gestión de conductores, aprobaciones e informes de soporte se mantienen o incorporan mediante las acciones ya existentes.
- Sin notificaciones push, sin Tailscale, sin ntfy, sin Firebase. Las solicitudes administrativas siguen consultándose en la app; el contador no es un servicio de notificaciones. No se toca la Raspberry.

## Limitaciones y seguridad

- Candidata: no se ha validado en un navegador de ejecución real ni con el Apps Script en producción. La política del Chromium disponible rechazó la navegación local (`ERR_BLOCKED_BY_ADMINISTRATOR`). Se realizaron pruebas de lógica Node y sintaxis, no una prueba integral de IndexedDB, service worker, presentación ni CORS del servidor.
- La referencia Android es también una candidata no compilada en este trabajo. Se ha aproximado su interfaz y funcionalidades usando el código Kotlin, sin garantizar identidad píxel a píxel.
- Sesión persistente local en IndexedDB, con caducidad máxima de 30 días desde login, revocación conocida al recibir rechazo del servidor y aislamiento lógico por cuenta. No se guardan contraseñas. El almacenamiento del navegador no cifra por sí mismo la caché ni el token; utiliza un perfil de navegador de confianza, no un equipo compartido. El cierre de sesión retira la sesión y conserva las copias/borradores aislados para recuperar después de autenticar la misma cuenta. Una revocación no puede conocerse mientras no haya red. Si el navegador borra datos del sitio, se perderán caché y cambios locales no enviados. Una sesión anterior a esta versión requiere iniciar sesión de nuevo.
- El mapa interactivo, llamadas de red, soporte y aprobaciones administrativas requieren conexión. Los mapas se cargan bajo demanda. La posición ya guardada puede consultarse offline. El primer acceso necesita Internet. La política actual de vinculación de dispositivo de las cuentas CHOFER del servidor puede impedir usar una misma cuenta simultáneamente en Android y web: no se ha eliminado esa protección.
- Planificador: orientación volumétrica, un producto por compartimento, reparto parcial y estimación de cruces. No certifica pesos/ejes, quinta rueda, ADR, restricciones de llenado o seguridad operacional. La planificación secuencial de varios clientes sigue pendiente. No usar como única base para cargas reales.
- Apps Script tiene cuotas; para administradores hay consultas adicionales de pendientes. Medir carga real antes de incrementar usuarios o reducir el intervalo. El intervalo no se garantiza con pestaña cerrada.

## Pruebas incluidas

Desde la carpeta del proyecto, con Node.js instalado: `node tests/core.test.js`.

Resultado local: 25/25 casos superados. También se verificó sintaxis de seis archivos/bloques JavaScript, 35 manejadores HTML, recursos locales e identidad de la URL `/exec`. Pruebas sobre datos ficticios. El fichero `tests/resultado.txt` contiene la salida.

Prueba manual mínima antes de publicar para uso real: iniciar sesión, comprobar que aparecen las cuatro colecciones, recargar sin conexión, crear un borrador local, recuperar conexión, comprobar que el borrador se envía, y validar un esquema BOTH desde los dos lados. No usar datos de producción para operaciones destructivas de prueba.
