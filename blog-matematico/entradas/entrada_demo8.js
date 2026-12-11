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

  /* Diseño de Determinante (barras verticales rectas) */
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
  .col-1 { grid-template-columns: repeat(1, auto); }
  .col-2 { grid-template-columns: repeat(2, auto); }
  .col-3 { grid-template-columns: repeat(3, auto); }
  .col-6 { grid-template-columns: repeat(6, auto); }

  /* Separador vertical para [A | I] */
  .sep-izq {
    border-left: 2px solid #2980b9;
    padding-left: 12px;
  }

  /* Colores para resaltar sustituciones y resultados */
  .azul-res { color: #1a5276; background-color: #d6eaf8; border-radius: 4px; padding: 0 5px; }
  .rojo-res { color: #c0392b; background-color: #fadbd8; border-radius: 4px; padding: 0 5px; }
  .verde-res { color: #196f3d; background-color: #d4efdf; border-radius: 4px; padding: 2px 8px; font-weight: bold; }
  .gris { color: #95a5a6; }

  .paso-flecha {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.85rem;
    color: #1a5276;
    font-family: 'Courier New', monospace;
    font-weight: bold;
  }
  .paso-flecha span.flecha { font-size: 1.4rem; line-height: 1; }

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
  <h2>Matriz inversa (n×n)</h2>
  <p>Matriz cuadrada <strong>A<sup>-1</sup></strong> que, al multiplicarse por la matriz original A, da como resultado la matriz identidad (<strong>A · A<sup>-1</sup> = I</strong>). Para matrices de tamaño <em>n×n</em> (siempre que |A| ≠ 0), se calcula ampliando la matriz con la identidad <strong>[A | I]</strong> y aplicando Gauss-Jordan hasta obtener <strong>[I | A<sup>-1</sup>]</strong>, o bien mediante la fórmula <strong>A<sup>-1</sup> = (1 / |A|) · Adj(A)</strong>.</p>

  <div class="ejemplo-box">
    <strong>Ejemplo 3×3 por Gauss-Jordan [A | I] ⟹ [I | A<sup>-1</sup>]:</strong>
    <div class="operacion-fila">
      <div class="matriz col-6">
        <span>1</span><span>2</span><span>0</span><span class="sep-izq gris">1</span><span class="gris">0</span><span class="gris">0</span>
        <span>0</span><span>1</span><span>3</span><span class="sep-izq gris">0</span><span class="gris">1</span><span class="gris">0</span>
        <span>0</span><span>0</span><span>1</span><span class="sep-izq gris">0</span><span class="gris">0</span><span class="gris">1</span>
      </div>

      <div class="paso-flecha">
        <span>F₂ − 3F₃ → F₂</span>
        <span>F₁ − 2F₂ → F₁</span>
        <span class="flecha">⟹</span>
      </div>

      <div class="matriz col-6">
        <span class="gris">1</span><span class="gris">0</span><span class="gris">0</span><span class="sep-izq azul-res">1</span><span class="azul-res">-2</span><span class="azul-res">6</span>
        <span class="gris">0</span><span class="gris">1</span><span class="gris">0</span><span class="sep-izq azul-res">0</span><span class="azul-res">1</span><span class="azul-res">-3</span>
        <span class="gris">0</span><span class="gris">0</span><span class="gris">1</span><span class="sep-izq azul-res">0</span><span class="azul-res">0</span><span class="azul-res">1</span>
      </div>
    </div>
    <div style="margin-top: 8px; font-size: 0.92rem; color: #555;">
      * Al transformar el lado izquierdo en la matriz identidad <strong>I</strong>, el lado derecho se convierte automáticamente en <strong>A<sup>-1</sup></strong>.
    </div>
  </div>

  <h2>Regla de Cramer</h2>
  <p>Método directo que utiliza determinantes para resolver sistemas de ecuaciones lineales cuadrados con solución única (|A| ≠ 0). El valor de cada incógnita se obtiene dividiendo el determinante donde se sustituye su columna por los <span class="rojo-res">términos independientes</span> entre el determinante principal.</p>

  <div class="ejemplo-box">
    <strong>Ejemplo práctico (2×2):</strong>
    <div class="operacion-fila">
      <div class="sistema-ecuaciones">
        2x + 3y = <span class="rojo-res">8</span><br>
        5x − 1y = <span class="rojo-res">3</span>
      </div>
      <span class="simbolo">⟹</span>
      <div>
        <div><strong>Δ (Principal):</strong></div>
        <div class="det col-2" style="margin-top: 4px;">
          <span>2</span><span>3</span>
          <span>5</span><span>-1</span>
        </div>
        <span class="simbolo"> = -2 − 15 = <span class="azul-res">-17</span></span>
      </div>
    </div>

    <hr style="border: 0; border-top: 1px solid #d6eaf8; margin: 15px 0;">

    <div class="operacion-fila">
      <span><strong>x =</strong></span>
      <div class="det col-2">
        <span class="rojo-res">8</span><span>3</span>
        <span class="rojo-res">3</span><span>-1</span>
      </div>
      <span class="simbolo">÷ (-17) =</span>
      <span>(-8 − 9) / -17 =</span>
      <span class="verde-res">x = 1</span>
    </div>

    <div class="operacion-fila">
      <span><strong>y =</strong></span>
      <div class="det col-2">
        <span>2</span><span class="rojo-res">8</span>
        <span>5</span><span class="rojo-res">3</span>
      </div>
      <span class="simbolo">÷ (-17) =</span>
      <span>(6 − 40) / -17 =</span>
      <span class="verde-res">y = 2</span>
    </div>
  </div>

  <h2>Ecuaciones cuadráticas</h2>
  <p>Ecuaciones polinómicas de segundo grado con la forma general <strong>ax<sup>2</sup> + bx + c = 0</strong> (con a ≠ 0). En el álgebra lineal se expresan como <strong>formas cuadráticas (X<sup>T</sup> · A · X)</strong> utilizando una matriz simétrica <strong>A</strong>, lo que permite clasificar cónicas (elipses, hipérbolas) o analizar la concavidad de superficies.</p>

  <div class="ejemplo-box">
    <strong>Representación matricial de una forma cuadrática (3x<sup>2</sup> + 4xy − 2y<sup>2</sup>):</strong>
    <div class="operacion-fila">
      <span class="simbolo">X<sup>T</sup> · A · X =</span>
      <div class="matriz col-2">
        <span>x</span><span>y</span>
      </div>
      <span class="simbolo">·</span>
      <div class="matriz col-2">
        <span class="azul-res">3</span><span class="rojo-res">2</span>
        <span class="rojo-res">2</span><span class="azul-res">-2</span>
      </div>
      <span class="simbolo">·</span>
      <div class="matriz col-1">
        <span>x</span>
        <span>y</span>
      </div>
      <span class="simbolo">= 3x<sup>2</sup> + 4xy − 2y<sup>2</sup></span>
    </div>
    <div style="margin-top: 8px; font-size: 0.92rem; color: #555;">
      * Nota cómo los coeficientes cuadráticos (<span class="azul-res">3</span> y <span class="azul-res">-2</span>) van en la diagonal principal, mientras que el término mixto (4xy) se divide en partes iguales (<span class="rojo-res">2</span> y <span class="rojo-res">2</span>) para mantener la matriz simétrica.
    </div>
  </div>

  <h2>Ecuaciones matriciales</h2>
  <p>Igualdades algebraicas donde las incógnitas y los coeficientes son matrices en lugar de números escalares (por ejemplo, <strong>A · X + B = C</strong>). Para despejar la matriz incógnita <strong>X</strong>, se suma o resta para aislar el término con X y luego se multiplica por la matriz inversa <strong>A<sup>-1</sup></strong> (respetando el lado por el que multiplica A, ya que el producto matricial no es conmutativo).</p>

  <div class="ejemplo-box">
    <strong>Despeje paso a paso de A · X + B = C:</strong>
    <div style="font-family: 'Courier New', monospace; font-weight: bold; line-height: 2; margin-bottom: 12px;">
      <div>1. Restamos B en ambos lados: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>A · X = C − B</code></div>
      <div>2. Multiplicamos por A<sup>-1</sup> a la izquierda: <code>A<sup>-1</sup> · A · X = A<sup>-1</sup> · (C − B)</code></div>
      <div>3. Como A<sup>-1</sup> · A = I: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="verde-res">X = A<sup>-1</sup> · (C − B)</span></div>
    </div>

    <hr style="border: 0; border-top: 1px solid #d6eaf8; margin: 15px 0;">

    <strong>Ejemplo numérico (con A<sup>-1</sup> ya calculada):</strong>
    <div class="operacion-fila">
      <span class="simbolo">X =</span>
      <div class="matriz col-2">
        <span>2</span><span>-1</span>
        <span>-1</span><span>1</span>
      </div>
      <span class="simbolo">·</span>
      <span class="simbolo">(</span>
      <div class="matriz col-2">
        <span>5</span><span>4</span>
        <span>3</span><span>6</span>
      </div>
      <span class="simbolo">−</span>
      <div class="matriz col-2">
        <span>1</span><span>2</span>
        <span>1</span><span>2</span>
      </div>
      <span class="simbolo">)</span>
    </div>

    <div class="operacion-fila">
      <span class="simbolo">X =</span>
      <div class="matriz col-2">
        <span>2</span><span>-1</span>
        <span>-1</span><span>1</span>
      </div>
      <span class="simbolo">·</span>
      <div class="matriz col-2">
        <span>4</span><span>2</span>
        <span>2</span><span>4</span>
      </div>
      <span class="simbolo">=</span>
      <div class="matriz col-2">
        <span class="verde-res">6</span><span class="verde-res">0</span>
        <span class="verde-res">-2</span><span class="verde-res">2</span>
      </div>
    </div>
  </div>
</section>`;
