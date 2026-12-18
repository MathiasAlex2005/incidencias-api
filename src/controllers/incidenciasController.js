const modelo = require('../models/incidencias');

const CATEGORIAS = ['red', 'software', 'hardware'];
const PRIORIDADES = ['baja', 'media', 'alta'];
const ESTADOS = ['abierta', 'resuelta'];

function validacionRespuesta(res, detalles) {
  return res.status(400).json({
    error: 'Solicitud inválida',
    detalle: detalles
  });
}

function validarIdParam(idTexto) {
  return /^\d+$/.test(idTexto);
}

module.exports = {
  listar(req, res) {
    let resultado = modelo.findAll();

    if (req.query.estado !== undefined) {
      if (!ESTADOS.includes(req.query.estado)) {
        return validacionRespuesta(res, ['El estado debe ser: abierta o resuelta']);
      }
      resultado = resultado.filter((item) => item.estado === req.query.estado);
    }

    if (req.query.categoria !== undefined) {
      if (!CATEGORIAS.includes(req.query.categoria)) {
        return validacionRespuesta(res, ['La categoría debe ser: red, software o hardware']);
      }
      resultado = resultado.filter((item) => item.categoria === req.query.categoria);
    }

    return res.status(200).json(resultado);
  },

  obtenerPorId(req, res) {
    if (!validarIdParam(req.params.id)) {
      return res.status(404).json({ error: 'Incidencia no encontrada' });
    }
    const incidencia = modelo.findById(Number(req.params.id));
    if (!incidencia) {
      return res.status(404).json({ error: 'Incidencia no encontrada' });
    }
    return res.status(200).json(incidencia);
  },

  crear(req, res) {
    const detalles = [];
    const titulo = typeof req.body.titulo === 'string' ? req.body.titulo.trim() : '';

    if (!titulo) detalles.push('El campo titulo es obligatorio');
    else if (titulo.length < 5) detalles.push('El campo titulo debe tener al menos 5 caracteres');

    if (!req.body.categoria) detalles.push('El campo categoria es obligatorio');
    else if (!CATEGORIAS.includes(req.body.categoria)) detalles.push('La categoría debe ser: red, software o hardware');

    if (!req.body.prioridad) detalles.push('El campo prioridad es obligatorio');
    else if (!PRIORIDADES.includes(req.body.prioridad)) detalles.push('La prioridad debe ser: baja, media o alta');

    if (detalles.length) return validacionRespuesta(res, detalles);

    const creada = modelo.create({
      titulo,
      categoria: req.body.categoria,
      prioridad: req.body.prioridad
    });
    return res.status(201).json(creada);
  },

  actualizar(req, res) {
    if (!validarIdParam(req.params.id)) {
      return res.status(404).json({ error: 'Incidencia no encontrada' });
    }

    const id = Number(req.params.id);
    const incidencia = modelo.findById(id);
    if (!incidencia) {
      return res.status(404).json({ error: 'Incidencia no encontrada' });
    }

    const detalles = [];
    if (req.body.prioridad === undefined && req.body.estado === undefined) {
      detalles.push('Debe enviar prioridad o estado para actualizar');
    }
    if (req.body.prioridad !== undefined && !PRIORIDADES.includes(req.body.prioridad)) {
      detalles.push('La prioridad debe ser: baja, media o alta');
    }
    if (req.body.estado !== undefined && !ESTADOS.includes(req.body.estado)) {
      detalles.push('El estado debe ser: abierta o resuelta');
    }
    if (detalles.length) return validacionRespuesta(res, detalles);

    return res.status(200).json(modelo.update(id, req.body));
  }
};
