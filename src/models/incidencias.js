const now = new Date().toISOString();

const incidencias = [
  {
    id: 1,
    codigo: 'INC-001',
    titulo: 'Falla de conexión de red',
    categoria: 'red',
    prioridad: 'alta',
    estado: 'abierta',
    fechaRegistro: now
  },
  {
    id: 2,
    codigo: 'INC-002',
    titulo: 'Aplicación no inicia',
    categoria: 'software',
    prioridad: 'media',
    estado: 'resuelta',
    fechaRegistro: now
  }
];

let nextId = 3;

function generarCodigo(id) {
  return `INC-${String(id).padStart(3, '0')}`;
}

module.exports = {
  findAll() {
    return incidencias;
  },
  findById(id) {
    return incidencias.find((item) => item.id === id);
  },
  create(data) {
    const id = nextId++;
    const incidencia = {
      id,
      codigo: generarCodigo(id),
      titulo: data.titulo.trim(),
      categoria: data.categoria,
      prioridad: data.prioridad,
      estado: 'abierta',
      fechaRegistro: new Date().toISOString()
    };
    incidencias.push(incidencia);
    return incidencia;
  },
  update(id, data) {
    const incidencia = this.findById(id);
    if (!incidencia) return null;
    if (data.prioridad !== undefined) incidencia.prioridad = data.prioridad;
    if (data.estado !== undefined) incidencia.estado = data.estado;
    return incidencia;
  }
};
