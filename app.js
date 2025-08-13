// 🧂 STOCK INICIAL (gramos, mililitros o unidades)
const stock = {
    harina: 10000,
    harinaGarbanzo: 2000,
    levadura: 500,
    sal: 500,
    aceite_oliva: 1000,
    grasa: 300,
    agua: 3000,
    salsaTomate: 2000,
    salsa: 5000,
    muzzarella: 8000,
    jamon: 3000,
    roquefort: 1000,
    choclo: 800,
    salsaBlanca: 400,
    huevo: 20, // unidades
    tomate: 1000,
    oregano: 200,
    pimienta: 50,
    morron: 1500,
    cebolla: 1000,
    rucula: 500,
    crudo: 1000,
    panceta: 1500,
    cheddar: 1500,
    salchicha: 1000,
    ajo: 200,
    aceitunas: 1000,
    provolone: 1000,
    parmesano: 1000,
    alioli: 500,
    acelga: 800,
    longaniza: 1000,
    pollo: 2000
  };
  
  const unidades = {
    harina: "g",
    harinaGarbanzo: "g",
    levadura: "g",
    sal: "g",
    aceite_oliva: "ml",
    grasa: "g",
    agua: "ml",
    salsaTomate: "g",
    salsa: "g",
    muzzarella: "g",
    jamon: "g",
    roquefort: "g",
    choclo: "g",
    salsaBlanca: "g",
    huevo: "unidades",
    tomate: "g",
    oregano: "g",
    pimienta: "g",
    morron: "g",
    cebolla: "g",
    rucula: "g",
    crudo: "g",
    panceta: "g",
    cheddar: "g",
    salchicha: "g",
    ajo: "g",
    aceitunas: "g",
    provolone: "g",
    parmesano: "g",
    alioli: "g",
    acelga: "g",
    longaniza: "g"
  };
  
  // Receta base masa para pizzas (igual para todas)
  const recetaMasa = {
    harina: 250,
    levadura: 5,
    sal: 5,
    aceite_oliva: 10
  };
  
  // Recetas pizzas
  const recetasPizza = {
    muzzarella: { salsa: 100, muzzarella: 300 },
    jamon_y_morrones: { salsa: 100, muzzarella: 250, jamon: 150, morron: 80 },
    fugazzeta: { muzzarella: 300, cebolla: 100 },
    calabresa: { salsa: 100, muzzarella: 250, longaniza: 100 },
    rucula_y_crudo: { salsa: 100, muzzarella: 250, rucula: 40, crudo: 80 },
    panceta_y_cheddar: { salsa: 100, muzzarella: 200, panceta: 80, cheddar: 100 },
    muzza_y_salchichas: { salsa: 100, muzzarella: 250, salchicha: 100 },
    cancha: { salsa: 100, muzzarella: 250, ajo: 5, oregano: 2, aceitunas: 30 },
    americana: { salsa: 100, muzzarella: 250, panceta: 60, huevo: 1 },
    roquefort: { muzzarella: 200, roquefort: 100 },
    cuatro_quesos: { muzzarella: 150, roquefort: 60, parmesano: 40, provolone: 50 },
    provolone: { muzzarella: 200, provolone: 120 },
    alioli: { salsa: 80, muzzarella: 250, alioli: 30 },
    acelga: { salsa: 80, muzzarella: 250, acelga: 100 },
    napolitana: { salsa: 100, muzzarella: 250, tomate: 60, ajo: 5, oregano: 2 },
    napolitana_con_jamon: { salsa: 100, muzzarella: 250, jamon: 100, tomate: 60, ajo: 5, oregano: 2 }
  };
  
  // Recetas empanadas (por unidad)
  const recetasEmpanada = {
    roquefort_y_jamon: { roquefort: 30, jamon: 40, muzzarella: 20 },
    humita: { choclo: 50, salsaBlanca: 30, muzzarella: 20 },
    jamon_muzzarella_y_huevo: { jamon: 40, muzzarella: 30, huevo: 0.5 },
    napolitana: { tomateEnCubo: 1/2, muzzarella: 30, jamon: 30 }
  };
  
  // Recetas fainá (entera o porción)
  const recetasFaina = {
    entera: { harinaGarbanzo: 500, agua: 600, aceite_oliva: 50, sal: 10 },
    porcion: { harinaGarbanzo: 100, agua: 120, aceite_oliva: 10, sal: 2 }
  };
  
  const ventasDelDia = [];
  
  function llenarSelectGustos() {
    const tipo = document.getElementById("tipoProducto").value;
    const select = document.getElementById("tipoGusto");
    const divEmpanadas = document.getElementById("listaEmpanadasCantidad");
    const cantidadContainer = document.getElementById("cantidadContainer");
    select.innerHTML = "";
    divEmpanadas.innerHTML = "";
  
    if (tipo === "pizza") {
      select.style.display = "inline-block";
      divEmpanadas.style.display = "none";
      cantidadContainer.style.display = "block";
      const opciones = Object.keys(recetasPizza);
      opciones.forEach(gusto => {
        const option = document.createElement("option");
        option.value = gusto;
        option.textContent = gusto.replaceAll("_", " ");
        select.appendChild(option);
      });
    } else if (tipo === "empanada") {
      select.style.display = "none";
      divEmpanadas.style.display = "block";
      cantidadContainer.style.display = "none";
  
      for (const gusto of Object.keys(recetasEmpanada)) {
        const label = document.createElement("label");
        label.style.display = "flex";
        label.style.justifyContent = "space-between";
        label.style.alignItems = "center";
        label.style.marginBottom = "6px";
        label.innerHTML = `
          <span>${gusto.replaceAll("_", " ")}</span>
          <input type="number" min="0" value="0" data-gusto="${gusto}" />
        `;
        divEmpanadas.appendChild(label);
      }
    } else if (tipo === "faina") {
      select.style.display = "inline-block";
      divEmpanadas.style.display = "none";
      cantidadContainer.style.display = "block";
      const opciones = ["entera", "porcion"];
      opciones.forEach(gusto => {
        const option = document.createElement("option");
        option.value = gusto;
        option.textContent = gusto;
        select.appendChild(option);
      });
    }
  }
  
  function registrarVenta() {
    const tipo = document.getElementById("tipoProducto").value;
    const cantidadInput = document.getElementById("cantidad");
    const cantidad = parseInt(cantidadInput.value) || 1;
  
    let ventasParaProcesar = [];
  
    if (tipo === "empanada") {
      // Tomar todas las cantidades ingresadas en inputs para cada gusto
      const divEmpanadas = document.getElementById("listaEmpanadasCantidad");
      const inputs = divEmpanadas.querySelectorAll('input[type="number"]');
      inputs.forEach(input => {
        const cant = parseInt(input.value);
        if (cant > 0) {
          ventasParaProcesar.push({ gusto: input.dataset.gusto, cantidad: cant });
        }
      });
  
      if (ventasParaProcesar.length === 0) {
        alert("Ingrese al menos una cantidad para empanadas.");
        return;
      }
    } else {
      // pizza o fainá con solo un gusto y cantidad
      const gusto = document.getElementById("tipoGusto").value;
      ventasParaProcesar.push({ gusto, cantidad });
    }
  
    // Verificamos stock para todas las ventas juntas antes de descontar
    // Sumamos todos los ingredientes necesarios por cada gusto * cantidad
    const ingredientesNecesarios = {};
  
    for (const venta of ventasParaProcesar) {
      let receta;
  
      if (tipo === "pizza") {
        receta = recetasPizza[venta.gusto];
        if (!receta) {
          alert(`Gusto de pizza no válido: ${venta.gusto}`);
          return;
        }
        receta = { ...recetaMasa, ...receta };
      } else if (tipo === "empanada") {
        receta = recetasEmpanada[venta.gusto];
        if (!receta) {
          alert(`Gusto de empanada no válido: ${venta.gusto}`);
          return;
        }
      } else if (tipo === "faina") {
        receta = recetasFaina[venta.gusto];
        if (!receta) {
          alert(`Tipo de fainá no válido: ${venta.gusto}`);
          return;
        }
      }
  
      for (const ing in receta) {
        ingredientesNecesarios[ing] = (ingredientesNecesarios[ing] || 0) + receta[ing] * venta.cantidad;
      }
    }
  
    // Verificar stock
    for (const ing in ingredientesNecesarios) {
      if (!stock.hasOwnProperty(ing) || stock[ing] < ingredientesNecesarios[ing]) {
        alert(`❌ No hay suficiente ${ing.replaceAll("_", " ")} para este pedido surtido.`);
        return;
      }
    }
  
    // Descontar stock
    for (const ing in ingredientesNecesarios) {
      stock[ing] -= ingredientesNecesarios[ing];
    }
  
    // Registrar cada venta individualmente
    ventasParaProcesar.forEach(venta => {
      ventasDelDia.push({ tipo, gusto: venta.gusto, cantidad: venta.cantidad });
    });
  
    actualizarUI();
  
    // Limpiar inputs empanadas después de registrar
    if (tipo === "empanada") {
      const divEmpanadas = document.getElementById("listaEmpanadasCantidad");
      const inputs = divEmpanadas.querySelectorAll('input[type="number"]');
      inputs.forEach(input => input.value = 0);
    } else {
      document.getElementById("cantidad").value = 1;
    }
  }
  
  function actualizarUI() {
    // Actualiza stock visual y ventas realizadas
    const listaStock = document.getElementById("listaStock");
    listaStock.innerHTML = "";
    for (const ingrediente in stock) {
      const li = document.createElement("li");
      li.textContent = `${ingrediente.replaceAll("_", " ")}: ${stock[ingrediente]} ${unidades[ingrediente] || ""}`;
      listaStock.appendChild(li);
    }
  
    const listaVentas = document.getElementById("listaVentas");
    listaVentas.innerHTML = "";
    ventasDelDia.forEach((venta, index) => {
      const li = document.createElement("li");
      li.textContent = `${venta.tipo.toUpperCase()} - ${venta.gusto.replaceAll("_", " ")} x ${venta.cantidad}`;
      listaVentas.appendChild(li);
    });
  }
  
  function mostrarReporteFinal() {
    const reporteDiv = document.getElementById("reporteFinal");
    reporteDiv.innerHTML = "<h3>Reporte final del día:</h3>";
  
    if (ventasDelDia.length === 0) {
      reporteDiv.innerHTML += "<p>No se registraron ventas hoy.</p>";
      return;
    }
  
    // Contar por gusto y tipo
    const resumen = {};
    ventasDelDia.forEach(({ tipo, gusto, cantidad }) => {
      const clave = `${tipo}_${gusto}`;
      resumen[clave] = (resumen[clave] || 0) + cantidad;
    });
  
    const ul = document.createElement("ul");
    for (const clave in resumen) {
      const [tipo, gusto] = clave.split("_");
      const li = document.createElement("li");
      li.textContent = `${tipo.toUpperCase()} - ${gusto.replaceAll("_", " ")}: ${resumen[clave]}`;
      ul.appendChild(li);
    }
    reporteDiv.appendChild(ul);
  }
  
  // EVENTOS
  document.getElementById("tipoProducto").addEventListener("change", llenarSelectGustos);
  document.getElementById("btnRegistrar").addEventListener("click", registrarVenta);
  document.getElementById("btnReporteFinal").addEventListener("click", mostrarReporteFinal);
  
  // Inicializamos
  llenarSelectGustos();
  actualizarUI();
  
  