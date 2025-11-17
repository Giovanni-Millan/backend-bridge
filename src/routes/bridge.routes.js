import {Router} from 'express'


//variables

import { ActualizarUsuarios, ConsularInfoUsuarios, ConsultarAdminPorCorreo, ConsultarAlumnosAdministracion, ConsultarAlumnosAdministracionDominical, ConsultarAlumnosAdministracionSabatino, ConsultarAlumnosAdministracionVirtual, ConsultarAlumnosContaduria, ConsultarAlumnosContaduriaDominical, ConsultarAlumnosContaduriaSabatino, ConsultarAlumnosContaduriaVirtual, ConsultarAlumnosCriminologia, ConsultarAlumnosCriminologiaDominical, ConsultarAlumnosCriminologiaSabatino, ConsultarAlumnosCriminologiaVirtual, ConsultarAlumnosDeporte, ConsultarAlumnosDeporteDominical, ConsultarAlumnosDeporteSabatino, ConsultarAlumnosDeporteVirtual, ConsultarAlumnosDerecho, ConsultarAlumnosDerechoDominical, ConsultarAlumnosDerechoSabatino, ConsultarAlumnosDerechoVirtual, ConsultarAlumnosIndustrial, ConsultarAlumnosIndustrialDominical, ConsultarAlumnosIndustrialSabatino, ConsultarAlumnosIndustrialVirtual, ConsultarAlumnosPedagogia, ConsultarAlumnosPedagogiaDominical, ConsultarAlumnosPedagogiaSabatino, ConsultarAlumnosPedagogiaVirtual, ConsultarAlumnosPsicologia, ConsultarAlumnosPsicologiaDominical, ConsultarAlumnosPsicologiaSabatino, ConsultarAlumnosPsicologiaVirtual, ConsultarAlumnosSistemas, ConsultarAlumnosSistemasDominical, ConsultarAlumnosSistemasSabatino, ConsultarAlumnosSistemasVirtual, ConsultarAlumnosTrabajoSocial, ConsultarAlumnosTrabajoSocialDominical, ConsultarAlumnosTrabajoSocialSabatino, ConsultarAlumnosTrabajoSocialVirtual, ConsultarAvisos, ConsultarCalisPorAlumno, ConsultarCalisPorCaliId, ConsultarInfoUsuarioId, ConsultarMaterias, ConsultarPerfilesDeEmparejamiento, ConsultarPerfilesDeEmparejamientoPorId, ConsultarPerfilesDeEmparejamientoPorMateria, ConsultarReportesSeguimientoEmocional, ConsultarReportesSeguimientoEmocionalPorAlumno, EliminarAlumno, EliminarAviso, EliminarNombre, EnviarFormulario, InscribirUsuarios, ModificarCalis, PruebaForm, SubirCalificaciones } from '../controllers/bridge.controllers.js'
import { CrearAvisos } from '../controllers/bridge.controllers.js'
import { AsignarGrupos } from '../controllers/bridge.controllers.js'

const router = Router()



//rutas de peticiones

router.post('/InscribirAlumnos',InscribirUsuarios)
router.post('/CrearRutas',CrearAvisos)
router.post('/AsignarGrupos',AsignarGrupos)
router.get('/ConsultarInfoUsuarios',ConsularInfoUsuarios)
router.get('/ConsultarInfoUsuarioId/:id',ConsultarInfoUsuarioId)
router.get('/ConsultarCalisPorAlumno/:id',ConsultarCalisPorAlumno) //docentes y administrativos Y ALUMNOS
router.get('/ConsultarAvisos',ConsultarAvisos)                     //docentes y administrativos Y ALUMNOS
router.patch('/ActualizarUsuarios/:id',ActualizarUsuarios)
router.delete('/EliminarUsuario/:id',EliminarNombre)
router.delete('/EliminarAviso/:id',EliminarAviso)
router.post('/SubirCalificaciones/:id',SubirCalificaciones)            //docentes
router.get('/ConsultarReportesSeguimientoEmocional',ConsultarReportesSeguimientoEmocional)                     //psicologo
router.get('/ConsultarReportesSeguimientoEmocionalPorAlumno/:id',ConsultarReportesSeguimientoEmocionalPorAlumno)  
router.get('/ConsultarCalisPorCaliId/:id',ConsultarCalisPorCaliId)
router.patch('/ModificarCalis/:id',ModificarCalis)    
router.patch('/EliminarAlumno/:id',EliminarAlumno)
router.get('/ConsultarAdminPorCorrer/:correo',ConsultarAdminPorCorreo) 

//CONSULTAR ALUMNOS POR Carrera (RUTAS)

// 🏫 ESCOLARIZADAS
router.get('/ConsultarAlumnosSistemas', ConsultarAlumnosSistemas);
router.get('/ConsultarAlumnosDerecho', ConsultarAlumnosDerecho);
router.get('/ConsultarAlumnosAdministracion', ConsultarAlumnosAdministracion);
router.get('/ConsultarAlumnosPsicologia', ConsultarAlumnosPsicologia);
router.get('/ConsultarAlumnosPedagogia', ConsultarAlumnosPedagogia);
router.get('/ConsultarAlumnosDeporte', ConsultarAlumnosDeporte);
router.get('/ConsultarAlumnosContaduria', ConsultarAlumnosContaduria);
router.get('/ConsultarAlumnosCriminologia', ConsultarAlumnosCriminologia);
router.get('/ConsultarAlumnosTrabajoSocial', ConsultarAlumnosTrabajoSocial);
router.get('/ConsultarAlumnosIndustrial', ConsultarAlumnosIndustrial);

// 📚 SABATINAS
router.get('/ConsultarAlumnosSistemasSabatino', ConsultarAlumnosSistemasSabatino);
router.get('/ConsultarAlumnosDerechoSabatino', ConsultarAlumnosDerechoSabatino);
router.get('/ConsultarAlumnosAdministracionSabatino', ConsultarAlumnosAdministracionSabatino);
router.get('/ConsultarAlumnosPsicologiaSabatino', ConsultarAlumnosPsicologiaSabatino);
router.get('/ConsultarAlumnosPedagogiaSabatino', ConsultarAlumnosPedagogiaSabatino);
router.get('/ConsultarAlumnosDeporteSabatino', ConsultarAlumnosDeporteSabatino);
router.get('/ConsultarAlumnosContaduriaSabatino', ConsultarAlumnosContaduriaSabatino);
router.get('/ConsultarAlumnosCriminologiaSabatino', ConsultarAlumnosCriminologiaSabatino);
router.get('/ConsultarAlumnosTrabajoSocialSabatino', ConsultarAlumnosTrabajoSocialSabatino);
router.get('/ConsultarAlumnosIndustrialSabatino', ConsultarAlumnosIndustrialSabatino);

// ☀️ DOMINICALES
router.get('/ConsultarAlumnosSistemasDominical', ConsultarAlumnosSistemasDominical);
router.get('/ConsultarAlumnosDerechoDominical', ConsultarAlumnosDerechoDominical);
router.get('/ConsultarAlumnosAdministracionDominical', ConsultarAlumnosAdministracionDominical);
router.get('/ConsultarAlumnosPsicologiaDominical', ConsultarAlumnosPsicologiaDominical);
router.get('/ConsultarAlumnosPedagogiaDominical', ConsultarAlumnosPedagogiaDominical);
router.get('/ConsultarAlumnosDeporteDominical', ConsultarAlumnosDeporteDominical);
router.get('/ConsultarAlumnosContaduriaDominical', ConsultarAlumnosContaduriaDominical);
router.get('/ConsultarAlumnosCriminologiaDominical', ConsultarAlumnosCriminologiaDominical);
router.get('/ConsultarAlumnosTrabajoSocialDominical', ConsultarAlumnosTrabajoSocialDominical);
router.get('/ConsultarAlumnosIndustrialDominical', ConsultarAlumnosIndustrialDominical);

// 💻 VIRTUALES
router.get('/ConsultarAlumnosSistemasVirtual', ConsultarAlumnosSistemasVirtual);
router.get('/ConsultarAlumnosDerechoVirtual', ConsultarAlumnosDerechoVirtual);
router.get('/ConsultarAlumnosAdministracionVirtual', ConsultarAlumnosAdministracionVirtual);
router.get('/ConsultarAlumnosPsicologiaVirtual', ConsultarAlumnosPsicologiaVirtual);
router.get('/ConsultarAlumnosPedagogiaVirtual', ConsultarAlumnosPedagogiaVirtual);
router.get('/ConsultarAlumnosDeporteVirtual', ConsultarAlumnosDeporteVirtual);
router.get('/ConsultarAlumnosContaduriaVirtual', ConsultarAlumnosContaduriaVirtual);
router.get('/ConsultarAlumnosCriminologiaVirtual', ConsultarAlumnosCriminologiaVirtual);
router.get('/ConsultarAlumnosTrabajoSocialVirtual', ConsultarAlumnosTrabajoSocialVirtual);
router.get('/ConsultarAlumnosIndustrialVirtual', ConsultarAlumnosIndustrialVirtual);



//Pendentes por cambiar nombre de funcion y ruta
//router.get('/ConsultarAlumnosSemestre6',ConsultarAlumnosSemestre6)


//ALUMNOS

router.get('/ConsultarPerfilesDeEmparejamiento',ConsultarPerfilesDeEmparejamiento)
router.get('/ConsultarPerfilesDeEmparejamientoPorId/:id',ConsultarPerfilesDeEmparejamientoPorId)
router.get('/ConsultarPerfilesDeEmparejamientoPorMateria/:id',ConsultarPerfilesDeEmparejamientoPorMateria)
router.post('/EnviarFormulario',EnviarFormulario)
router.post('/PruebaForm',PruebaForm)
router.get('/ConsultarMaterias',ConsultarMaterias)




export default router
