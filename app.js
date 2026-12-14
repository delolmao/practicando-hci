// Referencias del DOM
const formCita = document.getElementById('form-cita');
const tipoUsuario = document.getElementById('tipo-usuario');
const grupoCuidador = document.getElementById('grupo-cuidador');
const nombreCuidador = document.getElementById('nombre-cuidador');
const especialidad = document.getElementById('especialidad');
const fechaInput = document.getElementById('fecha');
const turnoInput = document.getElementById('turno');
const nombrePaciente = document.getElementById('nombre-paciente');
const alertaEstado = document.getElementById('alerta-estado');

const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');

const tituloRequisitos = document.getElementById('titulo-requisitos');
const listaRequisitos = document.getElementById('lista-requisitos');

const estadoCita = document.getElementById('estado-cita');
const resumenPaciente = document.getElementById('resumen-paciente');
const lineaCuidador = document.getElementById('linea-cuidador');
const resumenCuidador = document.getElementById('resumen-cuidador');
const resumenEspecialidad = document.getElementById('resumen-especialidad');
const resumenFecha = document.getElementById('resumen-fecha');

// Requisitos por especialidad (Heurística: Prevención de errores / Reconocimiento)
const requisitosPorEspecialidad = {
  'Medicina General': [
    'Documento de identidad (DNI) del paciente.',
    'Llegar 15 minutos antes de la hora reservada.',
    'Traer receta o resultados previos si los tuviera.'
  ],
  'Cardiología': [
    'DNI del paciente y orden médica (si aplica).',
    'Traer electrocardiogramas o análisis previos.',
    'Evitar cafeína 2 horas antes de la consulta.'
  ],
  'Geriatría': [
    'DNI del adulto mayor y del cuidador acompañante.',
    'Lista actualizada de medicamentos que toma actualmente.',
    'Llegar 20 minutos antes para triaje preferencial.'
  ],
  'Laboratorio Clínico': [
    'DNI del paciente y orden de laboratorio impresa o digital.',
    'Acudir en ayunas de 8 a 12 horas según examen.',
    'Llegar entre 07:00 a. m. y 09:30 a. m.'
  ]
};

function marcarPaso(activo) {
  [step1, step2, step3].forEach((step, idx) => {
    step.classList.toggle('active', idx + 1 === activo);
  });
}

// Mostrar campo de cuidador cuando corresponda
tipoUsuario.addEventListener('change', () => {
  const esCuidador = tipoUsuario.value === 'cuidador';
  grupoCuidador.classList.toggle('hidden', !esCuidador);
  nombreCuidador.required = esCuidador;
  marcarPaso(2);
});

// Actualizar requisitos automáticamente al cambiar especialidad
especialidad.addEventListener('change', () => {
  const esp = especialidad.value;
  tituloRequisitos.textContent = `Antes de acudir a ${esp}`;
  listaRequisitos.innerHTML = requisitosPorEspecialidad[esp]
    .map(item => `<li>${item}</li>`)
    .join('');
});

// Pasar al paso 2 cuando el usuario empieza a llenar datos personales
nombrePaciente.addEventListener('focus', () => marcarPaso(2));

// Botón Atrás sin perder datos (Heurística: Control y libertad del usuario)
document.getElementById('btn-atras').addEventListener('click', () => {
  marcarPaso(1);
  alertaEstado.textContent = 'Regresaste al paso 1. Tus datos ingresados se mantienen guardados.';
  alertaEstado.classList.remove('hidden');
});

// Confirmar cita (Heurística: Visibilidad del estado del sistema)
formCita.addEventListener('submit', (e) => {
  e.preventDefault();

  resumenPaciente.textContent = nombrePaciente.value.trim();
  resumenEspecialidad.textContent = especialidad.value;
  resumenFecha.textContent = `${fechaInput.value} - ${turnoInput.value}`;

  if (tipoUsuario.value === 'cuidador' && nombreCuidador.value.trim()) {
    resumenCuidador.textContent = nombreCuidador.value.trim();
    lineaCuidador.classList.remove('hidden');
  } else {
    lineaCuidador.classList.add('hidden');
  }

  estadoCita.textContent = 'Confirmada';
  estadoCita.className = 'badge badge-success';
  marcarPaso(3);

  alertaEstado.textContent = 'Cita confirmada con éxito. Revisa el resumen y los requisitos antes de acudir.';
  alertaEstado.classList.remove('hidden');
});

// Reprogramar cita
document.getElementById('btn-reprogramar').addEventListener('click', () => {
  nombrePaciente.value = resumenPaciente.textContent;
  especialidad.value = resumenEspecialidad.textContent;
  marcarPaso(1);
  alertaEstado.textContent = 'Modifica la fecha u horario arriba y presiona "Confirmar cita" para reprogramar.';
  alertaEstado.classList.remove('hidden');
  document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
});

// Cancelar cita
document.getElementById('btn-cancelar').addEventListener('click', () => {
  estadoCita.textContent = 'Cancelada';
  estadoCita.className = 'badge badge-danger';
  alertaEstado.textContent = 'La cita fue cancelada. Puedes agendar un nuevo horario cuando lo necesites.';
  alertaEstado.classList.remove('hidden');
});