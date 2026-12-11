contenidoEntrada = `
<style>
  /* Contenedor de operaciones y ejemplos */
  .ejemplo-box {
    background-color: #f4f8fb;
    border-left: 4px solid #2980b9;
    padding: 15px 20px;
    margin: 15px 0 25px 0;
    border-radius: 0 8px 8px 0;
    overflow-x: auto;
  }

  .operacion-fila {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin: 12px 0;
    font-size: 1.05rem;
  }

  .simbolo {
    font-weight: bold;
    color: #1a5276;
    font-size: 1.25rem;
  }

  /* Diseño de Matriz con corchetes */
  .matriz {
    display: inline-grid;
    gap: 8px 14px;
    padding: 8px 14px;
    position: relative;
    text-align: center;
    font-family: 'Courier New', monospace;
    font-weight: bold;
    color: #2c3e50;
    background-color: #ffffff;
    border-radius: 4px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  }

  .matriz::before, .matriz::after {
    content: "";
    position: absolute;
    top: 2px;
    bottom: 2px;
    width: 8px;
    border: 2.5px solid #1a5276;
  }
  .matriz::before { left: 2px; border-right: none; }
  .matriz::after { right: 2px; border-left: none; }

  /* Tamaños de columnas */
  .col-1 { grid-template-columns: repeat(1, auto); }
  .col-2 { grid-template-columns: repeat(2, auto); }
  .col-3 { grid-template-columns: repeat(3, auto); }
  .col-4 { grid-template-columns: repeat(4, auto); }

  /* Línea separadora para matriz expandida (aumentada) */
  .sep-izq {
    border-left: 2px solid #2980b9;
    padding-left: 12px;
    color: #1a5276;
  }

  /* Colores para pivotes, ceros y operaciones */
  .pivote { color: #1a5276; background-color: #d6eaf8; border-radius: 4px; padding: 0 5px; }
  .cero-nuevo { color: #2980b9; background-color: #ebf5fb; border-radius: 4px; padding: 0 5px; }
  .cero-base { color: #95a5a6; }
  .resaltado-res { color: #196f3d; background-color: #d4efdf; padding: 4px 10px; border-radius: 5px; font-weight: bold; }

  /* Etiqueta de operación elemental encima de la flecha */
  .paso-flecha {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.85rem;
    color: #1a5276;
    font-family: 'Courier New', monospace;
    font-weight: bold;
  }
  .paso-flecha span.flecha {
    font-size: 1.4rem;
    line-height: 1;
  }

  /* Caja de sistema de ecuaciones clásico */
  .sistema-ecuaciones {
    background: #ffffff;
    border: 1px solid #d6eaf8;
    border-left: 4px solid #1a5276;
    padding: 10px 16px;
    border-radius: 6px;
    font-family: 'Courier New', monospace;
    font-weight: bold;
    line-height: 1.7;
  }
</style>

<section>
  <h2>Sistemas de ecuaciones</h2>
  <p>Conjunto de dos o más ecuaciones lineales con varias incógnitas que comparten una solución común. Se representan de forma matricial mediante la ecuación <strong>A · X = B</strong>, donde <strong>A</strong> es la matriz de coeficientes, <strong>X</strong> el vector de incógnitas y <strong>B</strong> el vector de términos independientes.</p>

  <div class="ejemplo-box">
    <strong>Representación matricial (A · X = B):</strong>
    <div class="operacion-fila">
      <div class="sistema-ecuaciones">
        2x + 3y = 8<br>
        4x − 1y = 2
      </div>
      <span class="simbolo">⟹</span>
      <div class="matriz col-2">
        <span>2</span><span>3</span>
        <span>4</span><span>-1</span>
      </div>
      <span class="simbolo">·</span>
      <div class="matriz col-1">
        <span>x</span>
        <span>y</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-1">
        <span>8</span>
        <span>2</span>
      </div>
    </div>
  </div>

  <h2>Matriz expandida</h2>
  <p>También llamada <strong>matriz aumentada</strong>, se forma al combinar la matriz de coeficientes de un sistema de ecuaciones con la columna de los términos independientes, separadas por una línea vertical. Permite manipular todo el sistema de manera compacta mediante operaciones elementales de fila.</p>

  <div class="ejemplo-box">
    <strong>De sistema de ecuaciones a matriz expandida [A | B]:</strong>
    <div class="operacion-fila">
      <div class="sistema-ecuaciones">
        x + 2y − z = 4<br>
        3x − y + 2z = 1<br>
        2x + y + z = 5
      </div>
      <span class="simbolo">⟹</span>
      <div class="matriz col-4">
        <span>1</span><span>2</span><span>-1</span><span class="sep-izq">4</span>
        <span>3</span><span>-1</span><span>2</span><span class="sep-izq">1</span>
        <span>2</span><span>1</span><span>1</span><span class="sep-izq">5</span>
      </div>
    </div>
  </div>

  <h2>Método de Gauss</h2>
  <p>Algoritmo que consiste en aplicar operaciones elementales por filas sobre la matriz expandida hasta transformarla en una <strong>matriz triangular superior</strong> (forma escalonada, haciendo ceros debajo de la diagonal). Una vez escalonada, se hallan las incógnitas mediante <strong>sustitución regresiva</strong> de abajo hacia arriba.</p>

  <div class="ejemplo-box">
    <strong>Ejemplo paso a paso (2×2):</strong>
    <div class="operacion-fila">
      <div class="matriz col-3">
        <span class="pivote">1</span><span>2</span><span class="sep-izq">5</span>
        <span>3</span><span>4</span><span class="sep-izq">11</span>
      </div>

      <div class="paso-flecha">
        <span>F₂ − 3F₁ → F₂</span>
        <span class="flecha">⟹</span>
      </div>

      <div class="matriz col-3">
        <span class="pivote">1</span><span>2</span><span class="sep-izq">5</span>
        <span class="cero-nuevo">0</span><span class="pivote">-2</span><span class="sep-izq">-4</span>
      </div>
    </div>

    <div style="margin-top: 12px; font-size: 0.95rem; line-height: 1.7;">
      <div><strong>Sustitución regresiva:</strong></div>
      <div>1. De la fila 2: <code>-2y = -4</code> ⟹ <span class="resaltado-res">y = 2</span></div>
      <div>2. Sustituyendo en fila 1: <code>x + 2(2) = 5</code> ⟹ <code>x + 4 = 5</code> ⟹ <span class="resaltado-res">x = 1</span></div>
    </div>
  </div>

  <h2>Método de Gauss-Jordan</h2>
  <p>Extensión del método de Gauss que lleva la matriz expandida hasta su <strong>forma escalonada reducida</strong>. En este proceso se hacen ceros tanto por <strong>debajo como por encima</strong> de la diagonal principal y se convierten los pivotes en <strong>1</strong>, obteniendo directamente la solución sin necesidad de despejar.</p>

  <div class="ejemplo-box">
    <strong>Continuando el ejemplo anterior hasta la forma reducida:</strong>
    <div class="operacion-fila">
      <div class="matriz col-3">
        <span class="pivote">1</span><span>2</span><span class="sep-izq">5</span>
        <span class="cero-base">0</span><span class="pivote">-2</span><span class="sep-izq">-4</span>
      </div>

      <div class="paso-flecha">
        <span>F₂ ÷ (-2) → F₂</span>
        <span class="flecha">⟹</span>
      </div>

      <div class="matriz col-3">
        <span class="pivote">1</span><span>2</span><span class="sep-izq">5</span>
        <span class="cero-base">0</span><span class="pivote">1</span><span class="sep-izq">2</span>
      </div>

      <div class="paso-flecha">
        <span>F₁ − 2F₂ → F₁</span>
        <span class="flecha">⟹</span>
      </div>

      <div class="matriz col-3">
        <span class="pivote">1</span><span class="cero-nuevo">0</span><span class="sep-izq">1</span>
        <span class="cero-base">0</span><span class="pivote">1</span><span class="sep-izq">2</span>
      </div>
    </div>

    <div style="margin-top: 12px; font-size: 0.95rem;">
      <strong>Lectura directa:</strong> <span class="resaltado-res">x = 1</span> &nbsp;y&nbsp; <span class="resaltado-res">y = 2</span>
    </div>
  </div>
</section>`;
