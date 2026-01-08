// Variables globales
let cantidadTotal = 0;
let pacientesRegistrados = [];
let pacienteActual = 1;

/**
 * Inicia el proceso de registro de pacientes
 */
function iniciarRegistro() {
    const input = document.getElementById('cantidadPacientes');
    cantidadTotal = parseInt(input.value);
    
    // Validar que sea un número válido
    if (isNaN(cantidadTotal) || cantidadTotal <= 0) {
        alert('Por favor, ingrese un número válido mayor a 0');
        return;
    }
    
    // Ocultar sección de cantidad y mostrar sección de registro
    document.getElementById('seccionCantidad').style.display = 'none';
    document.getElementById('seccionRegistro').style.display = 'block';
    
    // Reiniciar variables
    pacientesRegistrados = [];
    pacienteActual = 1;
    
    // Actualizar número de paciente
    actualizarNumeroPaciente();
}

/**
 * Actualiza el número del paciente actual en la interfaz
 */
function actualizarNumeroPaciente() {
    document.getElementById('numeroPaciente').textContent = 
        `${pacienteActual} de ${cantidadTotal}`;
}

/**
 * Registra un paciente con sus datos
 */
function registrarPaciente() {
    // Obtener valores de los inputs
    const nombre = document.getElementById('nombre').value.trim();
    const edad = parseInt(document.getElementById('edad').value);
    const peso = parseFloat(document.getElementById('peso').value);
    const sexo = document.getElementById('sexo').value;
    
    // Validar que todos los campos estén completos
    if (!nombre || isNaN(edad) || isNaN(peso) || !sexo) {
        alert('Por favor, complete todos los campos correctamente');
        return;
    }
    
    // Crear diccionario (objeto) para el paciente
    let paciente = {};
    paciente['nombre'] = nombre;
    paciente['edad'] = edad;
    paciente['peso'] = peso;
    paciente['sexo'] = sexo;
    
    // Agregar paciente al array de pacientes registrados
    pacientesRegistrados.push(paciente);
    
    // Limpiar formulario
    limpiarFormulario();
    
    // Verificar si ya se registraron todos los pacientes
    if (pacienteActual >= cantidadTotal) {
        mostrarResultados();
    } else {
        pacienteActual++;
        actualizarNumeroPaciente();
    }
}

/**
 * Limpia los campos del formulario
 */
function limpiarFormulario() {
    document.getElementById('nombre').value = '';
    document.getElementById('edad').value = '';
    document.getElementById('peso').value = '';
    document.getElementById('sexo').value = '';
}

/**
 * Calcula el promedio de los pesos de todos los pacientes
 */
function calcularPromedioPeso() {
    let sumaPesos = 0;
    
    // Iterar sobre todos los pacientes y sumar sus pesos
    for (let i = 0; i < pacientesRegistrados.length; i++) {
        sumaPesos += pacientesRegistrados[i]['peso'];
    }
    
    // Calcular promedio
    const promedio = sumaPesos / pacientesRegistrados.length;
    
    return promedio;
}

/**
 * Muestra los resultados finales del día
 */
function mostrarResultados() {
    // Ocultar sección de registro
    document.getElementById('seccionRegistro').style.display = 'none';
    
    // Mostrar sección de resultados
    document.getElementById('seccionResultados').style.display = 'block';
    
    // Mostrar total de pacientes
    document.getElementById('totalPacientes').textContent = pacientesRegistrados.length;
    
    // Calcular y mostrar promedio de peso
    const promedio = calcularPromedioPeso();
    document.getElementById('promedioPeso').textContent = promedio.toFixed(2) + ' Kg';
    
    // Generar lista de pacientes
    mostrarListaPacientes();
}

/**
 * Genera y muestra la lista de todos los pacientes registrados
 */
function mostrarListaPacientes() {
    const contenedor = document.getElementById('listaPacientes');
    contenedor.innerHTML = '';
    
    // Crear una tarjeta para cada paciente
    for (let i = 0; i < pacientesRegistrados.length; i++) {
        const paciente = pacientesRegistrados[i];
        
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-paciente';
        
        tarjeta.innerHTML = `
            <div class="paciente-numero">Paciente #${i + 1}</div>
            <div class="paciente-info">
                <p><strong>Nombre:</strong> ${paciente['nombre']}</p>
                <p><strong>Edad:</strong> ${paciente['edad']} años</p>
                <p><strong>Peso:</strong> ${paciente['peso']} Kg</p>
                <p><strong>Sexo:</strong> ${paciente['sexo']}</p>
            </div>
        `;
        
        contenedor.appendChild(tarjeta);
    }
}
