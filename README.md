# Ejercicio 5-3: Sistema de Registro de Pacientes - Consultorio de Salud

## Descripción del Proyecto
Aplicación web para un consultorio de salud que permite mantener la información de cada paciente ordenada mediante el uso de estructuras de datos tipo diccionario. El sistema registra datos básicos de salud y calcula estadísticas sobre los pacientes atendidos en el día.

## Alcances del Proyecto

### Funcionalidades Principales

#### 1. Registro Inicial
- Solicitar al usuario la cantidad de pacientes atendidos en el día
- Almacenar este número como tipo entero (`parseInt`)
- Validar que sea un número válido mayor a 0
- Inicializar el sistema de registro basado en la cantidad ingresada

#### 2. Captura de Datos por Paciente
Cada paciente debe registrarse con los siguientes datos:
- **Nombre**: String con el nombre completo
- **Edad**: Número entero (años)
- **Peso**: Número decimal (kilogramos)
- **Sexo**: Selección entre opciones (Masculino, Femenino, Otro)

#### 3. Estructura de Datos - Diccionarios
- Uso de diccionarios (objetos JavaScript) para almacenar información de cada paciente
- Implementación de pares clave-valor usando sintaxis: `dict[key] = value`
- Cada paciente se representa como un diccionario independiente con las claves:
  - `paciente['nombre']`
  - `paciente['edad']`
  - `paciente['peso']`
  - `paciente['sexo']`

#### 4. Almacenamiento Ordenado
- Array de diccionarios para mantener todos los pacientes registrados
- Orden cronológico de registro (según ingreso del usuario)
- Acceso a datos específicos mediante claves del diccionario

#### 5. Cálculos Estadísticos
- **Promedio de Peso**: Calcular el promedio de los pesos de todos los pacientes atendidos
- Fórmula: `Suma de todos los pesos / Cantidad de pacientes`
- Resultado mostrado con 2 decimales de precisión

#### 6. Presentación de Resultados
- Panel de estadísticas con métricas principales
- Lista completa de pacientes con todos sus datos
- Numeración de pacientes para identificación
- Interfaz visual tipo tarjetas para cada paciente

### Tecnologías Utilizadas
- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Diseño responsivo con tema médico/salud
- **JavaScript (Vanilla)**: Lógica de negocio y manipulación del DOM

### Estructura de Archivos
```
Ejercicio5-3/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── img/
    └── js/
        └── app.js
```

## Conceptos de Programación Implementados

### 1. Diccionarios (Objetos)
```javascript
let paciente = {};
paciente['nombre'] = 'María García';
paciente['edad'] = 45;
paciente['peso'] = 68.5;
paciente['sexo'] = 'Femenino';
```

### 2. Arrays de Objetos
```javascript
let pacientesRegistrados = [];
pacientesRegistrados.push(paciente);
```

### 3. Conversión de Tipos de Datos
- `parseInt()`: Conversión a entero para cantidad y edad
- `parseFloat()`: Conversión a decimal para peso
- `.trim()`: Limpieza de espacios en strings

### 4. Iteración sobre Arrays
```javascript
for (let i = 0; i < pacientesRegistrados.length; i++) {
    let paciente = pacientesRegistrados[i];
    let peso = paciente['peso'];
}
```

### 5. Validaciones
- Verificación de campos vacíos
- Validación de tipos de datos numéricos
- Control de selección de opciones

## Flujo de la Aplicación

```
1. Inicio
   ↓
2. Solicitar cantidad de pacientes
   ↓
3. Para cada paciente:
   - Ingresar nombre
   - Ingresar edad
   - Ingresar peso
   - Seleccionar sexo
   - Crear diccionario
   - Almacenar en array
   ↓
4. Calcular promedio de peso
   ↓
5. Mostrar resultados:
   - Total de pacientes
   - Promedio de peso
   - Lista completa de pacientes
```

## Validaciones Implementadas

### Validación de Cantidad Inicial
- Número mayor a 0
- Tipo de dato numérico válido
- Mensaje de alerta en caso de error

### Validación de Datos del Paciente
- Nombre no vacío
- Edad como número entero válido
- Peso como número decimal válido
- Sexo seleccionado (no puede estar vacío)
- Mensaje de alerta para campos incompletos

## Características de Diseño

### Paleta de Colores
- Azul médico: `#00b4db` y `#0083b0`
- Tema profesional y limpio
- Alto contraste para legibilidad

### Layout Responsivo
- Diseño adaptable a diferentes tamaños de pantalla
- Grid flexible para estadísticas
- Optimización móvil con media queries

### Elementos Visuales
- Gradientes en fondos y botones
- Tarjetas con bordes de color para cada paciente
- Animaciones suaves al mostrar/ocultar secciones
- Iconos médicos (emoji 🏥)

### Experiencia de Usuario
- Flujo paso a paso intuitivo
- Feedback visual en interacciones
- Contador de progreso (Paciente X de Y)
- Limpieza automática de formularios

## Casos de Uso

### Ejemplo 1
**Entrada:**
- Cantidad de pacientes: 3
- Paciente 1: Juan Pérez, 45 años, 78.5 Kg, Masculino
- Paciente 2: María García, 32 años, 62.0 Kg, Femenino
- Paciente 3: Carlos López, 28 años, 85.3 Kg, Masculino

**Salida:**
- Total de pacientes: 3
- Promedio de peso: 75.27 Kg
- Lista completa con todos los datos de cada paciente

### Ejemplo 2
**Entrada:**
- Cantidad de pacientes: 2
- Paciente 1: Ana Torres, 55 años, 70.0 Kg, Femenino
- Paciente 2: Pedro Ruiz, 40 años, 90.0 Kg, Masculino

**Salida:**
- Total de pacientes: 2
- Promedio de peso: 80.00 Kg
- Lista completa con tarjetas individuales

## Ventajas del Uso de Diccionarios

1. **Organización**: Datos relacionados agrupados lógicamente
2. **Acceso por clave**: Fácil recuperación de datos específicos
3. **Escalabilidad**: Fácil agregar nuevos campos (ej: teléfono, dirección)
4. **Legibilidad**: Código más claro con `paciente['nombre']` vs índices numéricos
5. **Flexibilidad**: Cada paciente puede tener diferentes claves si es necesario

## Limitaciones Conocidas

- No hay persistencia de datos (se pierden al recargar la página)
- No permite editar pacientes ya registrados
- No hay opción de reiniciar sin recargar la página
- No incluye validaciones avanzadas (ej: peso razonable)
- No hay búsqueda o filtrado de pacientes

## Posibles Mejoras Futuras

### Funcionalidades
- Botón para reiniciar el registro
- Editar o eliminar pacientes registrados
- Búsqueda de pacientes por nombre
- Filtrado por sexo o rango de edad
- Exportar datos a CSV o PDF

### Estadísticas Adicionales
- Promedio de edad
- Distribución por sexo (gráfico)
- Paciente con mayor/menor peso
- IMC (Índice de Masa Corporal) - requiere altura
- Historial de visitas anteriores

### Datos Adicionales
- Altura para calcular IMC
- Teléfono de contacto
- Dirección
- Diagnóstico o motivo de consulta
- Medicamentos recetados
- Próxima cita

### Persistencia
- LocalStorage para guardar datos
- Conexión a base de datos
- Sistema de autenticación
- Múltiples consultorios/médicos

### Mejoras UX
- Gráficos estadísticos visuales
- Impresión de reportes
- Modo oscuro
- Internacionalización (múltiples idiomas)
- Alertas para datos inusuales

## Público Objetivo

- **Nivel**: Estudiante Trainee (Frontend)
- **Enfoque**: Aprendizaje de estructuras de datos (diccionarios/objetos)
- **Complejidad**: Intermedia - Básico/Intermedio

## Conceptos de Aprendizaje

Este proyecto permite practicar:
- Estructuras de datos tipo diccionario (objetos)
- Manipulación de arrays de objetos
- Operaciones matemáticas (promedio)
- Validación de formularios
- DOM manipulation
- Control de flujo de aplicación multi-paso
- Conversión de tipos de datos

## Autor
Ejercicio 5-3 - Curso Frontend
Sistema desarrollado con fines educativos

## Fecha
Enero 2026
