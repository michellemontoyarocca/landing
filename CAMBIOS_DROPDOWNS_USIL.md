# Cambios aplicados: Dropdowns Aliados USIL

Se actualizó `src/App.tsx` para integrar el menú público actual de Aliados USIL dentro del proyecto React/Vite enviado.

## Componentes agregados en App.tsx

- `PUBLIC_MENU`: fuente única de navegación pública.
- `PublicDropdown`: dropdown desktop con hover y click.
- `MobilePublicMenu`: menú responsive tipo panel móvil con acordeones.
- `Header` actualizado: ahora usa logo oficial, fondo azul USIL y accesos públicos.

## Menús implementados

### Corporación Educativa USIL
- Corporación Educativa USIL
- San Ignacio de Recalde
- Trabaja en USIL
- Docente practitioner USIL
- Club Empresarial USIL
- Proveedor USIL

### USIL tu puente al mundo
- Hello USIL
- Red Alumni en el mundo
- Empleabilidad Global
- Networking
- Comunidad
- Embajadores

### Aliados USIL
- Nuestra propuesta de valor
- ¿Quiénes son Aliados USIL?
- Comunidad de beneficios modo USIL
- Manual de Usuario

### Destaca en el mercado laboral
- San Ignacio University
- Escuela de Posgrado USIL
- Educación Continua
- Bolsa de trabajo
- Instituto de emprendedores USIL

## Accesos implementados

- Acceso Aliados USIL: mantiene la navegación interna al portal React del prototipo.
- Acceso Familia SIR: apunta a `/external/login`.
- Acceso empresa: apunta a `/portal`.

## Nota técnica

El proyecto recibido no incluía `node_modules` y el `package-lock.json` está vacío, por lo que no se pudo validar el build dentro del entorno sin reinstalar dependencias. El cambio principal fue realizado directamente sobre `src/App.tsx`.
