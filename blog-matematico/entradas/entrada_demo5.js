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
    font-size: 1.3rem;
  }

  /* Diseño visual de la Matriz con corchetes reales */
  .matriz {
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
  }

  /* Corchetes izquierdo y derecho */
  .matriz::before, .matriz::after {
    content: "";
    position: absolute;
    top: 2px;
    bottom: 2px;
    width: 8px;
    border: 2.5px solid #1a5276;
  }
  .matriz::before {
    left: 2px;
    border-right: none;
  }
  .matriz::after {
    right: 2px;
    border-left: none;
  }

  /* Tamaños de columnas para cada matriz */
  .col-1 { grid-template-columns: repeat(1, auto); }
  .col-2 { grid-template-columns: repeat(2, auto); }
  .col-3 { grid-template-columns: repeat(3, auto); }

  /* Resaltado para diagonales o elementos clave */
  .diag { color: #2980b9; background-color: #ebf5fb; border-radius: 4px; padding: 0 4px; }
  .cero { color: #95a5a6; }

  /* Cuadrícula para los tipos de matrices */
  .grid-tipos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    margin: 15px 0 25px 0;
  }

  .tipo-card {
    background: #ffffff;
    border: 1px solid #d6eaf8;
    border-radius: 8px;
    padding: 15px;
    text-align: center;
    box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    transition: transform 0.2s;
  }

  .tipo-card:hover {
    transform: translateY(-3px);
    border-color: #2980b9;
  }

  .tipo-card h4 {
    margin: 0 0 10px 0;
    color: #1a5276;
    font-size: 0.95rem;
  }
</style>

<section>
  <h2>Definición</h2>
  <p>Conjunto bidimensional de números o símbolos distribuidos de forma rectangular, en líneas verticales y horizontales, de manera que sus elementos se organizan en <strong>filas</strong> (horizontales) y <strong>columnas</strong> (verticales).</p>
  
  <div class="ejemplo-box">
    <div class="operacion-fila">
      <span class="simbolo">A =</span>
      <div class="matriz col-3">
        <span>a<sub>11</sub></span><span>a<sub>12</sub></span><span>a<sub>13</sub></span>
        <span>a<sub>21</sub></span><span>a<sub>22</sub></span><span>a<sub>23</sub></span>
      </div>
      <span style="font-size: 0.9rem; color: #555;">(Matriz de dimensión 2 × 3: 2 filas y 3 columnas)</span>
    </div>
  </div>

  <h2>Tipos de matrices</h2>
  <p>Dependiendo de su forma y de los valores de sus elementos, las matrices se clasifican en:</p>

  <div class="grid-tipos">
    <div class="tipo-card">
      <h4>Matriz Fila (1 × 3)</h4>
      <div class="matriz col-3">
        <span>4</span><span>-1</span><span>7</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Matriz Columna (3 × 1)</h4>
      <div class="matriz col-1">
        <span>2</span>
        <span>5</span>
        <span>-3</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Matriz Nula</h4>
      <div class="matriz col-2">
        <span class="cero">0</span><span class="cero">0</span>
        <span class="cero">0</span><span class="cero">0</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Cuadrada (Orden 2)</h4>
      <div class="matriz col-2">
        <span>3</span><span>8</span>
        <span>-2</span><span>6</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Diagonal</h4>
      <div class="matriz col-3">
        <span class="diag">5</span><span class="cero">0</span><span class="cero">0</span>
        <span class="cero">0</span><span class="diag">-2</span><span class="cero">0</span>
        <span class="cero">0</span><span class="cero">0</span><span class="diag">9</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Escalar</h4>
      <div class="matriz col-3">
        <span class="diag">4</span><span class="cero">0</span><span class="cero">0</span>
        <span class="cero">0</span><span class="diag">4</span><span class="cero">0</span>
        <span class="cero">0</span><span class="cero">0</span><span class="diag">4</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Identidad (I<sub>3</sub>)</h4>
      <div class="matriz col-3">
        <span class="diag">1</span><span class="cero">0</span><span class="cero">0</span>
        <span class="cero">0</span><span class="diag">1</span><span class="cero">0</span>
        <span class="cero">0</span><span class="cero">0</span><span class="diag">1</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Triangular Superior</h4>
      <div class="matriz col-3">
        <span class="diag">2</span><span>7</span><span>-1</span>
        <span class="cero">0</span><span class="diag">5</span><span>4</span>
        <span class="cero">0</span><span class="cero">0</span><span class="diag">8</span>
      </div>
    </div>

    <div class="tipo-card">
      <h4>Triangular Inferior</h4>
      <div class="matriz col-3">
        <span class="diag">6</span><span class="cero">0</span><span class="cero">0</span>
        <span>3</span><span class="diag">-1</span><span class="cero">0</span>
        <span>9</span><span>2</span><span class="diag">4</span>
      </div>
    </div>
  </div>

  <h2>Suma y Resta</h2>
  <p>Operación que consiste en sumar o restar los elementos que ocupan exactamente la misma posición en dos matrices. Para realizarla, ambas matrices deben tener las mismas dimensiones.</p>
  
  <div class="ejemplo-box">
    <strong>Ejemplo de Suma:</strong>
    <div class="operacion-fila">
      <div class="matriz col-2">
        <span>1</span><span>2</span>
        <span>5</span><span>0</span>
      </div>
      <span class="simbolo">+</span>
      <div class="matriz col-2">
        <span>3</span><span>4</span>
        <span>-2</span><span>6</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span>1+3</span><span>2+4</span>
        <span>5+(-2)</span><span>0+6</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span class="diag">4</span><span class="diag">6</span>
        <span class="diag">3</span><span class="diag">6</span>
      </div>
    </div>
  </div>

  <h2>Multiplicación escalar</h2>
  <p>Consiste en multiplicar cada uno de los elementos de una matriz por un número fijo llamado escalar (<em>k</em>).</p>
  
  <div class="ejemplo-box">
    <strong>Ejemplo (k = 3):</strong>
    <div class="operacion-fila">
      <span class="simbolo">3 ×</span>
      <div class="matriz col-2">
        <span>2</span><span>-1</span>
        <span>0</span><span>4</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span>3(2)</span><span>3(-1)</span>
        <span>3(0)</span><span>3(4)</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span class="diag">6</span><span class="diag">-3</span>
        <span class="diag">0</span><span class="diag">12</span>
      </div>
    </div>
  </div>

  <h2>Multiplicación matricial</h2>
  <p>Operación entre dos matrices donde se multiplican los elementos de cada <strong>fila</strong> de la primera matriz por los elementos de cada <strong>columna</strong> de la segunda y se suman los resultados. El número de columnas de A debe ser igual al número de filas de B.</p>
  <p><strong>Fórmula general:</strong> C<sub>ij</sub> = ∑ (A<sub>ik</sub> × B<sub>kj</sub>)</p>

  <div class="ejemplo-box">
    <strong>Ejemplo (2×2):</strong>
    <div class="operacion-fila">
      <div class="matriz col-2">
        <span>1</span><span>2</span>
        <span>3</span><span>4</span>
      </div>
      <span class="simbolo">×</span>
      <div class="matriz col-2">
        <span>2</span><span>0</span>
        <span>1</span><span>3</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span>(1·2 + 2·1)</span><span>(1·0 + 2·3)</span>
        <span>(3·2 + 4·1)</span><span>(3·0 + 4·3)</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span class="diag">4</span><span class="diag">6</span>
        <span class="diag">10</span><span class="diag">12</span>
      </div>
    </div>
  </div>

  <h2>Transpuesta (A<sup>T</sup>)</h2>
  <p>Se obtiene al intercambiar las filas por las columnas de una matriz original. La primera fila pasa a ser la primera columna, la segunda fila la segunda columna, y así sucesivamente.</p>
  
  <div class="ejemplo-box">
    <div class="operacion-fila">
      <span class="simbolo">A =</span>
      <div class="matriz col-3">
        <span class="diag">1</span><span class="diag">2</span><span class="diag">3</span>
        <span>4</span><span>5</span><span>6</span>
      </div>
      <span class="simbolo">⟹ A<sup>T</sup> =</span>
      <div class="matriz col-2">
        <span class="diag">1</span><span>4</span>
        <span class="diag">2</span><span>5</span>
        <span class="diag">3</span><span>6</span>
      </div>
    </div>
  </div>

  <h2>Inversa (2×2)</h2>
  <p>Es aquella matriz (A<sup>-1</sup>) que al multiplicarse por la matriz original (A) da como resultado la matriz identidad. Solo existe si su determinante (<em>ad - bc</em>) es diferente de cero.</p>
  
  <div class="ejemplo-box">
    <strong>Fórmula general:</strong>
    <div class="operacion-fila">
      <span class="simbolo">Si A =</span>
      <div class="matriz col-2">
        <span>a</span><span>b</span>
        <span>c</span><span>d</span>
      </div>
      <span class="simbolo">⟹ A<sup>-1</sup> =</span>
      <span style="font-family: 'Courier New', monospace; font-weight: bold;">1 / (ad - bc)</span>
      <span class="simbolo">×</span>
      <div class="matriz col-2">
        <span class="diag">d</span><span>-b</span>
        <span>-c</span><span class="diag">a</span>
      </div>
    </div>

    <hr style="border: 0; border-top: 1px solid #d6eaf8; margin: 15px 0;">

    <strong>Ejemplo práctico (Determinante = 4·2 - 7·1 = 1):</strong>
    <div class="operacion-fila">
      <span class="simbolo">A =</span>
      <div class="matriz col-2">
        <span>4</span><span>7</span>
        <span>1</span><span>2</span>
      </div>
      <span class="simbolo">⟹ A<sup>-1</sup> =</span>
      <span style="font-family: 'Courier New', monospace; font-weight: bold;">1/1 ×</span>
      <div class="matriz col-2">
        <span class="diag">2</span><span class="diag">-7</span>
        <span class="diag">-1</span><span class="diag">4</span>
      </div>
    </div>
  </div>
</section>`;
