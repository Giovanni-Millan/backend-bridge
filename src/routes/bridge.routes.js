import {Router} from 'express'


//variables

import { ActualizarUsuarios, ConsularInfoUsuarios, ConsultarAdminPorCorreo, ConsultarAlumnosAdministracion, ConsultarAlumnosDerecho, ConsultarAlumnosPedagogia, ConsultarAlumnosPsicologia, ConsultarAlumnosSistemas, ConsultarAvisos, ConsultarCalisPorAlumno, ConsultarCalisPorCaliId, ConsultarInfoUsuarioId, ConsultarMaterias, ConsultarPerfilesDeEmparejamiento, ConsultarPerfilesDeEmparejamientoPorId, ConsultarPerfilesDeEmparejamientoPorMateria, ConsultarReportesSeguimientoEmocional, ConsultarReportesSeguimientoEmocionalPorAlumno, EliminarAlumno, EliminarAviso, EliminarNombre, EnviarFormulario, InscribirUsuarios, ModificarCalis, PruebaForm, SubirCalificaciones } from '../controllers/bridge.controllers.js'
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
router.get('/ConsultarAlumnosSistemas',ConsultarAlumnosSistemas)
router.get('/ConsultarAlumnosDerecho',ConsultarAlumnosDerecho)
router.get('/ConsultarAlumnosPedagogia',ConsultarAlumnosPedagogia)
router.get('/ConsultarAlumnosPsicologia',ConsultarAlumnosPsicologia)
router.get('/ConsultarAlumnosAdministracion',ConsultarAlumnosAdministracion)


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
