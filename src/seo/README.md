# SEO Configuration

Esta carpeta contiene toda la configuración SEO del portfolio.

## Archivos

### `metadata.ts`
Configuración principal de metadata para Next.js incluyendo:
- Meta tags básicos (title, description, keywords)
- Open Graph tags para redes sociales
- Twitter Cards
- Robots y configuración de crawlers
- Iconos y manifest
- Verificación de motores de búsqueda
- URLs canónicas y alternativas

### `jsonld.ts`
Structured data (JSON-LD) para mejorar la comprensión de los motores de búsqueda:
- Schema.org Person (información personal)
- Schema.org WebSite (información del sitio)
- Schema.org ProfilePage (página de perfil)

### Otros archivos SEO del proyecto

#### `/public/robots.txt`
Configuración de robots para crawlers de motores de búsqueda.

#### `/src/app/sitemap.ts`
Sitemap dinámico generado automáticamente por Next.js.

## Uso

### En layout.tsx

```tsx
import { metadata } from '@/seo/metadata';

export { metadata };
```

### Para JSON-LD

```tsx
import { personJsonLd, websiteJsonLd } from '@/seo/jsonld';

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
/>
```

## Configuración requerida

Antes de desplegar, actualiza:

1. **URL del sitio**: Cambia `https://midominioqueniidea.com` por tu dominio real
2. **Redes sociales**: Actualiza los enlaces de GitHub, LinkedIn, Twitter
3. **Imagen OG**: Crea `/public/og-image.png` (1200x630px)
4. **Verificación**: Agrega códigos de Google Search Console, Bing, etc.
5. **Twitter handle**: Actualiza `@tuusuario` con tu usuario real

## Checklist SEO

- [ ] Actualizar dominio en todos los archivos
- [ ] Crear imagen Open Graph (1200x630px)
- [ ] Crear favicon y apple-touch-icon
- [ ] Agregar códigos de verificación de Search Console
- [ ] Actualizar enlaces de redes sociales
- [ ] Revisar keywords relevantes
- [ ] Configurar Google Analytics (opcional)
- [ ] Configurar sitemap en Google Search Console
- [ ] Probar con herramientas:
  - [ ] Google Rich Results Test
  - [ ] Facebook Sharing Debugger
  - [ ] Twitter Card Validator
  - [ ] Lighthouse SEO audit
