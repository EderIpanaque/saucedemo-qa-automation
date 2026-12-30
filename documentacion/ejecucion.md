# Resultados de ejecución de pruebas

## 1. Ambiente de pruebas

| Componente | Versión / Descripción |
|---|---|
| Sistema operativo | Windows |
| Node.js | 24.18.0 |
| npm | 11.16.0 |
| Playwright | 1.56.1 |
| TypeScript | 5.8.3 |
| Navegador | Chromium 141.0.7390.37 |
| Aplicación | https://www.saucedemo.com/ |
| Fecha de ejecución | 29/12/2026 |

## 2. Ejecución funcional automatizada

| ID | Escenario | Resultado | Duración |
|---|---|---|---|
| CP-01 | Completar la compra exitosamente | PASSED | 5.0 s |
| CP-02 | Validar código postal obligatorio | PASSED | 4.4 s |

- Total de pruebas: 2
- Pruebas exitosas: 2
- Pruebas fallidas: 0
- Tiempo total: 10.5 segundos
- Tasa de éxito: 100 %

## 3. Validación de estabilidad

Se realizaron cinco repeticiones de cada escenario
automatizado para evaluar la consistencia de los
resultados y detectar posibles fallos intermitentes.

Comando utilizado:

    npm test -- --repeat-each=5

| Indicador | Resultado |
|---|---|
| Ejecuciones totales | 10 |
| Ejecuciones exitosas | 10 |
| Ejecuciones fallidas | 0 |
| Workers | 1 |
| Retries configurados | 0 |
| Tiempo total | 13.9 segundos |
| Tasa de éxito | 100 % |

## 4. Conclusiones

Los dos escenarios automatizados cumplieron con
los resultados esperados.

Durante las diez ejecuciones de estabilidad no se
observaron fallos intermitentes.

Los tiempos registrados corresponden a ejecuciones
funcionales y no constituyen una evaluación de
rendimiento.

## 5. Reporte de ejecución

Para generar y consultar el reporte HTML ejecutar:

    npm test
    npm run report

El reporte permite consultar los escenarios,
pasos, validaciones y tiempos de ejecución.

## 6. Herramientas de apoyo

Se utilizó ChatGPT de OpenAI como asistencia en el
análisis, diseño de escenarios, generación del código,
documentación y verificaciones técnicas iniciales.

Los resultados presentados corresponden a las
ejecuciones realizadas en el entorno local del candidato.