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
    margin: 10px 0;
    font-size: 1.1rem;
  }

  .simbolo {
    font-weight: bold;
    color: #1a5276;
    font-size: 1.25rem;
  }

  /* Diseño de Determinante (barras verticales rectas en lugar de corchetes) */
  .det {
    display: inline-grid;
    gap: 8px 14px;
    padding: 8px 12px;
    position: relative;
    text-align: center;
    font-family: 'Courier New', monospace;
    font-weight: bold;
    color: #2c3e50;
    background-color: #ffffff;
    border-radius: 4px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    border-left: 2.5px solid #1a5276;
    border-right: 2.5px solid #1a5276;
  }

  /* Tamaños de columnas */
  .col-2 { grid-template-columns: repeat(2, auto); }
  .col-3 { grid-template-columns: repeat(3, auto); }

  /* Colores para diagonales y signos */
  .diag-p { color: #1a5276; background-color: #d6eaf8; border-radius: 4px; padding: 0 5px; }
  .diag-s { color: #c0392b; background-color: #fadbd8; border-radius: 4px; padding: 0 5px; }
  .fila-extra { opacity: 0.65; border-top: 1px dashed #aeb6bf; padding-top: 4px; }
  .tachado { color: #bdc3c7; text-decoration: line-through; }
  .resaltado-res { color: #196f3d; background-color: #d4efdf; padding: 3px 8px; border-radius: 5px; font-weight: bold; }

  .nota-color {
    font-size: 0.9rem;
    margin-top: 8px;
    color: #555;
  }
</style>

<section>
  <h2>Determinantes</h2>
  <p>Valor escalar (un único número) asociado exclusivamente a una matriz cuadrada. Se representa con barras verticales <strong>|A|</strong> o <strong>det(A)</strong>, e indica propiedades clave como si la matriz es invertible (cuando |A| ≠ 0) o si un sistema de ecuaciones tiene solución única.</p>

  <div class="ejemplo-box">
    <div class="operacion-fila">
      <span class="simbolo">det(A) = |A| =</span>
      <div class="det col-2">
        <span>a<sub>11</sub></span><span>a<sub>12</sub></span>
        <span>a<sub>21</sub></span><span>a<sub>22</sub></span>
      </div>
      <span class="simbolo">=</span>
      <span class="resaltado-res">Número real (escalar)</span>
    </div>
  </div>

  <h2>Determinantes de 2×2</h2>
  <p>Para una matriz cuadrada de orden 2, el determinante se calcula restando el producto de la <span class="diag-s">diagonal secundaria</span> al producto de la <span class="diag-p">diagonal principal</span>.</p>

  <div class="ejemplo-box">
    <strong>Fórmula general:</strong>
    <div class="operacion-fila">
      <div class="det col-2">
        <span class="diag-p">a</span><span class="diag-s">b</span>
        <span class="diag-s">c</span><span class="diag-p">d</span>
      </div>
      <span class="simbolo">=</span>
      <span>(<span class="diag-p">a · d</span>) − (<span class="diag-s">b · c</span>)</span>
    </div>

    <hr style="border: 0; border-top: 1px solid #d6eaf8; margin: 15px 0;">

    <strong>Ejemplo práctico:</strong>
    <div class="operacion-fila">
      <span class="simbolo">|A| =</span>
      <div class="det col-2">
        <span class="diag-p">5</span><span class="diag-s">3</span>
        <span class="diag-s">2</span><span class="diag-p">4</span>
      </div>
      <span class="simbolo">=</span>
      <span>(<span class="diag-p">5 · 4</span>) − (<span class="diag-s">3 · 2</span>)</span>
      <span class="simbolo">=</span>
      <span>20 − 6</span>
      <span class="simbolo">=</span>
      <span class="resaltado-res">14</span>
    </div>
  </div>

  <h2>Determinantes de 3×3 (Regla de Sarrus)</h2>
  <p>Método directo para matrices de 3×3 que consiste en repetir las <strong>dos primeras filas</strong> debajo de la tercera. Luego, se suman los productos de las tres diagonales descendentes y se les resta la suma de las tres diagonales ascendentes.</p>

  <div class="ejemplo-box">
    <strong>Ejemplo paso a paso (repitiendo filas 1 y 2):</strong>
    <div class="operacion-fila">
      <span class="simbolo">|B| =</span>
      <div class="det col-3">
        <span class="diag-p">2</span><span>1</span><span class="diag-s">3</span>
        <span>0</span><span class="diag-p">4</span><span>1</span>
        <span class="diag-s">2</span><span>5</span><span class="diag-p">1</span>
        <span class="fila-extra">2</span><span class="fila-extra">1</span><span class="fila-extra">3</span>
        <span class="fila-extra">0</span><span class="fila-extra">4</span><span class="fila-extra">1</span>
      </div>
      <div style="font-size: 0.95rem; line-height: 1.7;">
        <div><span class="diag-p">Descendentes (+):</span> (2·4·1) + (0·5·3) + (2·1·1) = 8 + 0 + 2 = <strong>10</strong></div>
        <div><span class="diag-s">Ascendentes (−):</span> (3·4·2) + (1·5·2) + (1·1·0) = 24 + 10 + 0 = <strong>34</strong></div>
        <div style="margin-top: 6px;"><span class="simbolo">|B| =</span> 10 − 34 = <span class="resaltado-res">-24</span></div>
      </div>
    </div>
    <p class="nota-color">* Las filas punteadas en la parte inferior son la repetición de las dos primeras filas para completar las diagonales.</p>
  </div>

  <h2>Cofactores (n×n)</h2>
  <p>Método general para calcular el determinante de una matriz cuadrada de cualquier tamaño (<em>n×n</em>). Consiste en elegir una fila o columna (preferiblemente la que tenga más ceros) y sumar cada elemento multiplicado por su <strong>cofactor</strong> (el signo de su posición por el determinante de la submatriz que queda al tachar su fila y columna).</p>

  <div class="ejemplo-box">
    <strong>1. Matriz de signos alternantes por posición:</strong>
    <div class="operacion-fila">
      <div class="det col-3">
        <span class="diag-p">+</span><span class="diag-s">−</span><span class="diag-p">+</span>
        <span class="diag-s">−</span><span class="diag-p">+</span><span class="diag-s">−</span>
        <span class="diag-p">+</span><span class="diag-s">−</span><span class="diag-p">+</span>
      </div>
      <span style="font-size: 0.92rem; color: #555;">(Siempre empieza con <strong>+</strong> en la esquina superior izquierda)</span>
    </div>

    <hr style="border: 0; border-top: 1px solid #d6eaf8; margin: 15px 0;">

    <strong>2. Ejemplo desarrollando por la primera fila:</strong>
    <div class="operacion-fila">
      <div class="det col-3">
        <span class="diag-p">3</span><span class="diag-s">2</span><span class="diag-p">1</span>
        <span>0</span><span>4</span><span>5</span>
        <span>1</span><span>0</span><span>2</span>
      </div>
      <span class="simbolo">=</span>
      <span><span class="diag-p">+3</span></span>
      <div class="det col-2">
        <span>4</span><span>5</span>
        <span>0</span><span>2</span>
      </div>
      <span><span class="diag-s">−2</span></span>
      <div class="det col-2">
        <span>0</span><span>5</span>
        <span>1</span><span>2</span>
      </div>
      <span><span class="diag-p">+1</span></span>
      <div class="det col-2">
        <span>0</span><span>4</span>
        <span>1</span><span>0</span>
      </div>
    </div>

    <div class="operacion-fila" style="margin-top: 12px;">
      <span class="simbolo">=</span>
      <span>3(8 − 0) − 2(0 − 5) + 1(0 − 4)</span>
      <span class="simbolo">=</span>
      <span>24 + 10 − 4</span>
      <span class="simbolo">=</span>
      <span class="resaltado-res">30</span>
    </div>
  </div>
</section>`;
