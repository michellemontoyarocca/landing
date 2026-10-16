# Aliados USIL · prototipo de experiencia alumni

Prototipo de interfaz para explorar una comunidad de egresados: perfil profesional, postulaciones, oportunidades, networking, evaluaciones y comunidad. Los perfiles, ofertas, puntuaciones y otras cifras son **datos de demostración**. Este repositorio no constituye un portal institucional ni acredita afiliación oficial con USIL.

## Qué se puede explorar

- Página de entrada con accesos a comunidad y oportunidades.
- Navegación de portal con vistas de perfil, portafolio, postulaciones, networking y evaluaciones.
- Diseño adaptable para escritorio y móvil.

## Tecnología

React 19, TypeScript, Vite 6, Tailwind CSS 4, Lucide y Motion.

## Desarrollo

```bash
npm ci
npm run dev
```

Abrir `http://localhost:3000`. Para comprobar tipos y compilación:

```bash
npm run lint
npm run build
```

La aplicación actual funciona con datos locales de demostración. No requiere `GEMINI_API_KEY`; la referencia previa a esa variable pertenecía a la plantilla inicial y no describe el funcionamiento actual.

## Próximos pasos

1. Sustituir datos de muestra por una API con autorización y políticas de privacidad.
2. Validar flujos con egresados reales y pruebas de accesibilidad.
3. Dividir `src/App.tsx` en módulos y cargar vistas bajo demanda para reducir el paquete inicial.
4. Revisar dependencias antes de un despliegue público.
