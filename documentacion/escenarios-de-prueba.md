# Escenarios de prueba de SauceDemo

La prioridad se basa en el impacto sobre la compra. CP-01 y CP-02 recorren el mismo camino con datos controlados y difieren en un solo campo. CP-03 cubre una regla del carrito antes de iniciar la compra.

## Preparación común

Abrir [SauceDemo](https://www.saucedemo.com/) en un contexto nuevo de Chromium, sin sesión previa ni productos guardados. Usar el perfil estándar y la clave de práctica que muestra el sitio. El catálogo debe incluir **Sauce Labs Backpack** y **Sauce Labs Bike Light**. Los datos personales de ejemplo son ficticios.

## CP-01 · Completar la compra de una mochila

**Positivo · E2E funcional · Prioridad alta · Automatizado**

**Objetivo y riesgo.** Comprobar que el resumen corresponde al artículo elegido y que se puede finalizar la compra. Un cambio de producto o de importe podría pasar inadvertido si solo se verificara el mensaje final.

**Datos y precondiciones.** Preparación común. Una unidad de Sauce Labs Backpack. Nombre Ana, apellido Prueba y código postal 15001. Los importes de referencia corresponden al catálogo de demostración observado.

| Paso | Acción | Resultado esperado |
| --- | --- | --- |
| 1 | Iniciar sesión con el perfil estándar. | Se muestra el inventario. |
| 2 | Pulsar Add to cart en la mochila y abrir el carrito. | El contador marca 1. Hay una sola línea de Sauce Labs Backpack con cantidad 1. |
| 3 | Pulsar Checkout. | Se abre el formulario de información del comprador. |
| 4 | Completar los tres campos y pulsar Continue. | El resumen muestra la mochila, cantidad 1, subtotal USD 29.99, impuesto USD 2.40 y total USD 32.39. |
| 5 | Pulsar Finish. | Se abre la ruta `/checkout-complete.html` con el mensaje “Thank you for your order!”. |

**Decisión.** Automatizar por el impacto de una interrupción de la compra, la repetibilidad del recorrido y la posibilidad de comprobar importes antes de confirmar.

## CP-02 · Impedir el avance sin código postal

**Negativo · Validación funcional · Prioridad alta · Automatizado**

**Objetivo y riesgo.** Comprobar que no se llegue al resumen con datos de envío incompletos y que el mensaje identifique qué corregir.

**Datos y precondiciones.** Preparación común. Una Sauce Labs Backpack. Nombre Ana y apellido Prueba. Dejar el código postal vacío. Los demás datos coinciden con CP-01 para aislar la causa del rechazo.

| Paso | Acción | Resultado esperado |
| --- | --- | --- |
| 1 | Iniciar sesión y agregar la mochila desde el catálogo. | Inventario disponible y contador en 1. |
| 2 | Abrir el carrito y pulsar Checkout. | Hay una mochila de cantidad 1 y se abre el formulario del comprador. |
| 3 | Completar nombre y apellido. Dejar vacío el código postal y pulsar Continue. | Aparece “Error: Postal Code is required”. Se mantiene la ruta `/checkout-step-one.html`, el campo sigue editable y el resumen no se muestra. |

**Decisión.** Automatizar porque el resultado es inequívoco y el costo adicional es bajo. Comprobar el mensaje junto con el bloqueo permite detectar si la aplicación muestra un error pero avanza igualmente.

## CP-03 · Conservar el otro producto al retirar la mochila

**Regla de negocio · Consistencia del carrito · Prioridad media · Manual**

**Objetivo y riesgo.** Verificar que al retirar un artículo se conserva el otro y que la lista, el contador y los botones del catálogo reflejan la misma selección.

**Datos y precondiciones.** Preparación común. Una Sauce Labs Backpack y una Sauce Labs Bike Light.

| Paso | Acción | Resultado esperado |
| --- | --- | --- |
| 1 | Iniciar sesión y agregar ambos artículos. | El contador llega a 2. |
| 2 | Abrir el carrito. | Se muestran dos líneas con los artículos seleccionados. |
| 3 | Pulsar Remove en la fila de la mochila. | El contador baja a 1. Solo queda Sauce Labs Bike Light con cantidad 1. |
| 4 | Pulsar Continue Shopping. | La mochila ofrece Add to cart y la luz mantiene Remove. |
| 5 | Volver a abrir el carrito. | Solo figura Sauce Labs Bike Light. |

**Decisión.** Mantenerlo manual en esta entrega para concentrar los dos scripts en la finalización y el bloqueo del checkout. Es el siguiente candidato a automatizar si aumenta la frecuencia de cambios en el carrito o aparecen defectos de sincronización.
