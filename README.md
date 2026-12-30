# SauceDemo · Pruebas de compra

Dos pruebas de interfaz en Chromium comprueban qué ocurre al enviar el formulario de compra con y sin código postal. Un tercer escenario propone una verificación manual del carrito.

| ID | Cobertura | Ejecución |
| --- | --- | --- |
| CP-01 | Producto, cantidad, importes y confirmación de compra | Playwright |
| CP-02 | Mensaje y bloqueo del avance al faltar el código postal | Playwright |
| CP-03 | Conservación del artículo restante tras retirar otro | Manual |

[Escenarios completos, riesgos y prioridades](documentacion/escenarios-de-prueba.md) · [Resumen de ejecución](documentacion/ejecucion.md)

## Puesta en marcha

Se requiere acceso a internet, Node.js con npm y un sistema compatible con Chromium. Se recomienda Node.js 22 o 24. El proyecto admite Node.js desde 20.18 y usa `process.loadEnvFile`. Las dependencias están fijadas en `package-lock.json` con Playwright Test 1.56.1 y TypeScript 5.8.3.

Clonar o descargar el repositorio, abrir la carpeta que contiene `package.json` y ejecutar los comandos desde allí.

```sh
node --version
npm --version
npm ci
npx playwright install chromium
```

En Linux, si faltan bibliotecas del sistema, usar `npx playwright install --with-deps chromium` con los permisos necesarios.

### Configuración local

Copiar la plantilla una sola vez. En PowerShell se usa el siguiente comando.

```powershell
Copy-Item .env.example .env
```

En macOS o Linux usar `cp .env.example .env`.

Abrir [SauceDemo](https://www.saucedemo.com/) y consultar los datos de práctica que aparecen debajo del formulario. Editar el archivo local `.env`. Asignar a `SAUCE_USER` el usuario estándar, primero en la lista de perfiles, y a `SAUCE_PASSWORD` la clave común de la demo. Guardar el archivo. Si esas variables ya están definidas en el sistema, sus valores tienen precedencia.

Usar exclusivamente los datos de la demo. Mantener fuera del repositorio el archivo `.env`, los reportes y cualquier grabación o traza que pueda contener datos de sesión.

## Ejecución y reporte

```sh
npm run typecheck
npm test
npm run report
```

El primer comando comprueba los tipos. El segundo ejecuta las dos pruebas y genera `playwright-report/index.html`. El tercero abre el informe HTML del último intento. Revisar los pasos de cada caso y detener el servidor con Ctrl+C. El resultado esperado es **2 passed** sin reintentos.

| Objetivo | Comando |
| --- | --- |
| Ver el navegador | `npm run test:headed` |
| Ejecutar solo la compra | `npm test -- --grep CP-01` |
| Ejecutar solo el rechazo | `npm test -- --grep CP-02` |
| Comprobar estabilidad | `npm test -- --repeat-each=3` |

Para una demostración más pausada en PowerShell se puede activar `DEMO`. La pausa visual de 350 ms entre acciones no condiciona las validaciones.

```powershell
$env:DEMO = "1"
npm run test:headed
Remove-Item Env:DEMO
npm run report
```

Si falta una variable, revisar que el archivo se llame exactamente `.env` y esté junto a `package.json`. Si falla la navegación, comprobar la disponibilidad del sitio y el acceso a internet. Ante un cambio de importes, verificar primero si cambió el catálogo.

## Arquitectura y decisiones

- [Pruebas](tests/checkout.spec.ts) contiene los datos ficticios, las aserciones y los pasos visibles del reporte. Cada caso recibe una página en un contexto aislado. El `beforeEach` reproduce la preparación común desde una sesión nueva.
- [LoginPage](pages/LoginPage.ts) centraliza la autenticación. [ShoppingPage](pages/ShoppingPage.ts) agrupa catálogo y carrito. [CheckoutPage](pages/CheckoutPage.ts) modela el formulario, el resumen y la confirmación. Los Page Objects concentran las interacciones y el archivo de pruebas expresa los resultados esperados.
- [Configuración](playwright.config.ts) define Chromium, la URL, los reportes y el atributo `data-test` de SauceDemo. Se localizan los botones por rol y nombre. El botón Add to cart se busca dentro de la tarjeta elegida por nombre exacto para evitar depender de la posición.
- Las acciones esperan que el elemento esté listo. Las aserciones web de Playwright vuelven a consultar la interfaz hasta cumplir la condición o agotar el tiempo disponible. No hay pausas fijas de sincronización ni reintentos de casos. Un solo worker facilita seguir la demostración.
- Se seleccionaron ambos recorridos del checkout para comparar aceptación y rechazo variando un único dato. CP-03 queda documentado para ejecución manual.

## Supuestos, límites y mejoras

La demo se presenta en inglés. Los importes esperados son valores de referencia observados para la mochila. No se infiere una regla fiscal general. La confirmación valida lo visible en la interfaz. Quedan fuera la persistencia en backend, los pagos reales y otros navegadores. La disponibilidad del sitio público es una dependencia externa.

Como siguientes pasos se propone automatizar CP-03, probar la corrección del formulario después del rechazo y ejecutar la suite en CI con secretos protegidos.

## Recursos y asistencia

- [SauceDemo](https://www.saucedemo.com/) como aplicación de práctica.
- Documentación de Playwright para [locators](https://playwright.dev/docs/locators), [aserciones](https://playwright.dev/docs/test-assertions) y [Page Objects](https://playwright.dev/docs/pom).
- Se utilizó ChatGPT de OpenAI para analizar el alcance, proponer escenarios, generar código y documentación y realizar verificaciones técnicas iniciales con Playwright. Los resultados de referencia y sus condiciones se indican en el resumen de ejecución.
