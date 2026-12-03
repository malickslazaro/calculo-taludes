# Cálculo de taludes

Calculadora web de estabilidad de taludes en un solo archivo (`index.html`), sin dependencias ni servidor.

## Qué calcula

- **Rotura circular** en suelo homogéneo por **Bishop simplificado** y **Fellenius** (método ordinario de rebanadas), con búsqueda automática del círculo crítico en una malla de centros y radios (círculos por el pie y tangentes a distintas cotas hasta el estrato firme).
- **Talud infinito** con nivel freático paralelo al talud (m = h<sub>w</sub>/z).
- Presión intersticial por coeficiente r<sub>u</sub>, sobrecarga uniforme en coronación y sismo pseudoestático (k<sub>h</sub>).
- Dibujo del perfil a escala, mapa de FS mínimo por centro, círculo crítico con sus rebanadas y tabla de rebanadas.

## Uso

Abrir `index.html` en el navegador. Los datos se recuerdan en el propio navegador.

## Comprobación

```bash
node test/test.js
```

Contrasta el motor con el ejemplo de referencia ACADS 1(a) (FS Bishop ≈ 0,99) y con la solución cerrada del talud infinito.

## Limitaciones

Herramienta de predimensionado: suelo homogéneo, superficies circulares, r<sub>u</sub> constante. El FS exigido debe comprobarse con la normativa aplicable (CTE DB SE-C, Guía de cimentaciones en obras de carretera, Eurocódigo 7). No sustituye el informe de un técnico competente.

---
WTG · Way To Grow
