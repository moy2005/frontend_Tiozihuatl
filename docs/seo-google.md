# Publicación y verificación en Google

El origen oficial es `https://iestiozihuatl.com.mx`, sin `www`. La portada canónica es la raíz. `/inicio` continúa como redirección para vínculos anteriores, incluso cuando el router de la PWA sirve el shell sin conexión.

## 1. Validar el build y publicar

1. Ejecuta `npm run build:pwa`. El comando verifica los hashes de la PWA y el HTML, las canónicas y el sitemap del build.
2. En Cloudflare, ve a **Workers & Pages → frontend-tiozihuatl → Settings → Builds & deployments** y confirma la rama de producción, el comando `npm run build:pwa` y el directorio `dist/frontend/browser`. El proyecto documenta `feat/cloudflare-pwa` como rama de producción.
3. Publica los cambios en la rama de producción. Si el panel indica `main`, integra primero mediante el PR correspondiente. Espera el estado **Success** del despliegue.
4. Ejecuta `npm run verify:seo:deployed` y `npm run verify:pwa:deployed -- https://iestiozihuatl.com.mx`. Estas comprobaciones distinguen la portada prerenderizada del shell del portal, prueban respuestas HTTP y revisan la integridad de los recursos que prepara el worker.
5. Si falla alguna comprobación, revisa el despliegue y las reglas de Cloudflare antes de enviar el sitemap a Google. Mantén desactivadas las opciones que inyecten código o reescriban el HTML después del build.

## 2. Consolidar los dominios en Cloudflare

- **www.** Dentro del proyecto Pages, abre **Custom domains → Set up a custom domain**, añade `www.iestiozihuatl.com.mx` y espera a que quede activo con certificado HTTPS. En la zona del dominio, abre **Rules → Redirect Rules**, crea una regla de redirección con `http.host eq "www.iestiozihuatl.com.mx"` y destino dinámico `concat("https://iestiozihuatl.com.mx", http.request.uri.path)`. Elige `301` y activa la conservación de parámetros de consulta. La regla debe afectar solo a `www`.
- **pages.dev de producción.** Desde la cuenta, abre **Bulk Redirects** y crea una lista con origen `frontend-tiozihuatl.pages.dev/`, destino `https://iestiozihuatl.com.mx/` y código `301`. Activa coincidencia de subrutas, conservación del sufijo de ruta y de la consulta. No incluyas subdominios de vista previa. Crea y activa una regla para esa lista. [Guía de Cloudflare Pages](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/)
- **Dominio anterior.** Si el instituto administra otro dominio citado por directorios, comprueba primero que sea suyo. Redirige las páginas que tengan equivalencia y actualiza los enlaces institucionales.

Comprobación en PowerShell:

```powershell
curl.exe -sSI https://www.iestiozihuatl.com.mx/noticias
curl.exe -sSI https://frontend-tiozihuatl.pages.dev/noticias
curl.exe -sSI https://iestiozihuatl.com.mx/inicio
```

Las dos primeras deben devolver `301` a `https://iestiozihuatl.com.mx/noticias`. La tercera debe devolver `301` a la portada oficial.

## 3. Enviar a Google Search Console

1. En [Search Console](https://search.google.com/search-console/), añade la propiedad **Dominio** `iestiozihuatl.com.mx`, sin protocolo ni ruta. Si ya existe una propiedad verificada, úsala.
2. Copia el valor TXT que proporciona Google y agrégalo en **Cloudflare → DNS → Records → Add record → TXT** en el nombre indicado por Google. Para la raíz usa `@`. Conserva los demás TXT y mantén el de verificación después de confirmar.
3. En **Sitemaps**, envía `https://iestiozihuatl.com.mx/sitemap.xml`. Comprueba que Google pueda leerlo.
4. En **Inspección de URLs**, prueba en vivo `https://iestiozihuatl.com.mx/`. Revisa que Google pueda acceder e indexar, que el HTML renderizado contenga el nombre institucional y que la canónica declarada sea esa URL. Después selecciona **Solicitar indexación**. Repite la inspección para `/about/` y `/contactanos/`.
5. Revisa más adelante **Indexación → Páginas** y la canónica seleccionada por Google. Cuando haya datos, compara en **Rendimiento** las consultas del nombre completo, `IEST Tiozihuatl` e `IEST`. La solicitud de indexación no fija plazos ni una posición. [Verificación de la propiedad](https://support.google.com/webmasters/answer/9008080) · [Solicitudes de rastreo](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

Si ya hay una ficha de Google Maps del plantel, reclama o actualiza esa ficha antes de crear otra. Usa el nombre público del establecimiento, el sitio oficial y dirección, teléfono y horario aprobados por el instituto. [Directrices de Google](https://support.google.com/business/answer/3038177)
