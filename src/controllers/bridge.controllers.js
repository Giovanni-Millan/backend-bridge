import { pool } from "../db/db.js";

//?ADMINISTRADOR
//INSCRIBIR USUARIOS
export const InscribirUsuarios= async(req,res) =>{

    try {
    const {
      nombre,
      apellido_paterno,
      apellido_materno,
      fecha_nacimiento,
      curp,
      correo,
      contraseña,
      telefono,
      direccion,
      cuatrimestre,
      carrera
    } = req.body;

    const [rows] = await pool.query(
      `INSERT INTO alumnos 
      (nombre, apellido_paterno, apellido_materno, fecha_nacimiento, curp, correo, contraseña, telefono, direccion, cuatrimestre, carrera) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        apellido_paterno,
        apellido_materno,
        fecha_nacimiento,
        curp,
        correo,
        contraseña,
        telefono,
        direccion,
        cuatrimestre,
        carrera
      ]
    );

    console.log(req.body);

    res.send({
      id_alumno: rows.insertId,
      nombre,
      apellido_paterno,
      apellido_materno,
      fecha_nacimiento,
      curp,
      correo,
      contraseña,
      telefono,
      direccion,
      cuatrimestre,
      carrera
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al registrar al alumno", error });
  }
    
    
}

//CREAR AVISOS
export const CrearAvisos= async(req,res) =>{
    try {
        const {titulo,descripcion}=req.body;
    
        const [rows] = await pool.query('INSERT INTO Avisos(titulo,descripcion) VALUES (?,?);',[titulo,descripcion])
        console.log(req.body)
        res.send({
            id_aviso:rows.insertId,
            titulo,
            descripcion
        }) 
    } catch (error) {
        console.log(error)
    }
}

//ASIGNAR GRUPOS
export const AsignarGrupos= async(req,res) =>{
    try {
        const {claveGrupo,id_alumno}=req.body;
    
        const [rows] = await pool.query('INSERT INTO Grupos (clave_grupo,id_alumno) VALUES (?,?)',[claveGrupo,id_alumno])
        console.log(req.body)
        res.send({
            id_grupo:rows.insertId,
            claveGrupo,
            id_alumno
        }) 
    } catch (error) {
        console.log(error)
    }
}

//CONSULTAR INFORMACION DE USUARIOS
export const ConsularInfoUsuarios = async(req,res)=>{

    try {

        const [rows] = await pool.query('select * from Alumnos')
        res.json(rows);

    } catch (error) {
        console.log(error)
        
    }
}

//CONSULTAR INFORMACION DE USUARIOS POR ID

export const ConsultarInfoUsuarioId = async(req,res)=>{
	//porbar el id del URL
	console.log(req.params.id);
	
	const [rows] = await pool.query('select * from Alumnos where id_alumno=?',[req.params.id])
	console.log(rows) //prueba de la consulta en la consola
	
	res.json(rows[0]) // prueba en vista
	
	if(rows.length<=0)return res.status(404).json({
		message: "note not found"
	});
}

//CONSULTAR CALIFICACIONES
export const ConsultarCalisPorAlumno = async(req,res)=>{
	//porbar el id del URL
    try {
        console.log(req.params.id);
        
        const [rows] = await pool.query('select C.id_calificacion, M.nombre_materia, C.parcial_1, C.parcial_2 , C.parcial_3,  ROUND((C.parcial_1 + C.parcial_2 + C.parcial_3) / 3) AS Promedio_Calificaciones  from Alumnos A inner join Calificaciones C on A.id_alumno=C.id_alumno join Materias M on M.id_materia=C.id_materia where A.id_alumno=?;',[req.params.id])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
}

//CONSULTAR CALIFICACIONES POR ID
export const ConsultarCalisPorCaliId = async(req,res)=>{
	//porbar el id del URL
    try {

        const id=req.params.id
        console.log(req.params.id);
        
        const [rows] = await pool.query('select * from Calificaciones C Join Materias m ON C.id_materia=M.id_materia where id_calificacion=?;',[id])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
}

//CONSULTAR USUARIO ADMIN POR CORREO
export const ConsultarAdminPorCorreo = async(req,res)=>{
//porbar el id del URL
    try {

        const correo=req.params.correo
        console.log(req.params.correo);
            
        const [rows] = await pool.query('select * from administrativos where correo=?',[correo])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
}

//CONSULTAR AVISOS
export const ConsultarAvisos = async(req,res)=>{
	
    try {

        const [rows] = await pool.query('select * from Avisos')
        res.json(rows);

    } catch (error) {
        console.log(error)
        
    }
}

//IMPRIMIR BOLETAS

//ACTUALIZAR USUARIOS
export const ActualizarUsuarios = async (req, res) => {
  try {
    const id_alumno = req.params.id;
    console.log("ID del alumno:", id_alumno);

    const {
      nombre,
      apellido_paterno,
      apellido_materno,
      fecha_nacimiento,
      curp,
      correo,
      contraseña,
      telefono,
      direccion,
      cuatrimestre,
      carrera
    } = req.body;

    // Verifica si al menos un campo fue enviado
    if (
      !nombre && !apellido_paterno && !apellido_materno && !fecha_nacimiento &&
      !curp && !correo && !contraseña && !telefono && !direccion &&
      !cuatrimestre && !carrera
    ) {
      return res.status(400).json({ message: "No se proporcionaron campos para actualizar" });
    }

    const [result] = await pool.query(
      `UPDATE alumnos SET
        nombre = IFNULL(?, nombre),
        apellido_paterno = IFNULL(?, apellido_paterno),
        apellido_materno = IFNULL(?, apellido_materno),
        fecha_nacimiento = IFNULL(?, fecha_nacimiento),
        curp = IFNULL(?, curp),
        correo = IFNULL(?, correo),
        contraseña = IFNULL(?, contraseña),
        telefono = IFNULL(?, telefono),
        direccion = IFNULL(?, direccion),
        cuatrimestre = IFNULL(?, cuatrimestre),
        carrera = IFNULL(?, carrera)
      WHERE id_alumno = ?`,
      [
        nombre || null,
        apellido_paterno || null,
        apellido_materno || null,
        fecha_nacimiento || null,
        curp || null,
        correo || null,
        contraseña || null,
        telefono || null,
        direccion || null,
        cuatrimestre || null,
        carrera || null,
        id_alumno
      ]
    );

    console.log("Resultado de la registrarzación:", result);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Alumno no encontrado" });
    }

    res.json({ message: "Alumno registrar caliszado correctamente" });

  } catch (error) {
    console.error("Error al actualizar el alumno:", error);
    res.status(500).json({
      message: "Error al actualizar el alumno",
      error: error.message
    });
  }
};


export const ModificarCalis=async (req,res)=>{   
    try {
        const id_calificacion=req.params.id;
        console.log(id_calificacion)
        const {parcial_1,parcial_2,parcial_3}=req.body;
        const [result]=await pool.query('UPDATE Calificaciones SET parcial_1=IFNULL(?,parcial_1), parcial_2=IFNULL(?,parcial_2), parcial_3=IFNULL(?,parcial_3) where id_calificacion=?',[parcial_1,parcial_2,parcial_3,id_calificacion]) 
        
        res.json("recibido")
        console.log(result)
        if(result.affectedRows===0)return res.status(404).json({
            message:"name not found"
        }) 
    } catch (error) {
        console.log(error)   
    } 
}    

//ELIMINAR USUARIOS
export const EliminarNombre=async(req,res)=>{
    try {
        const [result]=await pool.query('DELETE FROM Alumnos WHERE id_alumno=?',[req.params.id])
        
        console.log(result)
        if(result.affectedRows <=0) return res.status(404).json({
            message:"name not found"
        })
    
        res.send('nombre eliminado')
        res.status(204)
    } catch (error) {
        console.log(error)
    }
}


//ELIMINAR AVISOS
export const EliminarAviso=async(req,res)=>{
    try {
        const [result]=await pool.query('DELETE FROM Avisos WHERE id_aviso=?',[req.params.id])
        
        console.log(result)
        if(result.affectedRows <=0) return res.status(404).json({
            message:"name not found"
        })
    
        res.send('aviso eliminado')
        res.status(204)
    } catch (error) {
        console.log(error)
    }
}

export const EliminarAlumno=async (req,res)=>{   
    try {
        const id_alumno=req.params.id;
        
        const [result]=await pool.query('UPDATE Alumnos SET cuatrimestre=0 where id_alumno=?',[id_alumno]) 
        
        res.json("Alumno Eliminado")
        console.log(result)
        if(result.affectedRows===0)return res.status(404).json({
            message:"name not found"
        }) 
    } catch (error) {
        console.log(error)   
    } 
}  

//! ------------------------------------------------------------------------------------------------------------------------------------------------------------
//CONSULTAR ALUMNOS POR CARRERA
// 🏫 ESCOLARIZADAS
export const ConsultarAlumnosSistemas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Ingenieria En Sistemas Computacionales' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDerecho = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Derecho' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosAdministracion = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Administración' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPsicologia = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Psicologia' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPedagogia = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Pedagogia' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDeporte = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Ciencias del deporte y gestion deportiva' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosContaduria = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Contaduria' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosCriminologia = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Criminologia' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosTrabajoSocial = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Trabajo social' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosIndustrial = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Ingenieria Industrial' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

// 📚 SABATINAS
export const ConsultarAlumnosSistemasSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Alumnos WHERE carrera='Ingenieria En Sistemas Computacionales - Sabatino' AND cuatrimestre>0;"
    );
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDerechoSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Derecho - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosAdministracionSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Administración - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPsicologiaSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Psicologia - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPedagogiaSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Pedagogia - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDeporteSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ciencias del deporte y gestion deportiva - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosContaduriaSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Contaduria - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosCriminologiaSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Criminologia - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosTrabajoSocialSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Trabajo social - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosIndustrialSabatino = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ingenieria Industrial - Sabatino' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

// ☀️ DOMINICALES
export const ConsultarAlumnosSistemasDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ingenieria En Sistemas Computacionales - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDerechoDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Derecho - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosAdministracionDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Administración - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPsicologiaDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Psicologia - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPedagogiaDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Pedagogia - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDeporteDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ciencias del deporte y gestion deportiva - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosContaduriaDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Contaduria - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosCriminologiaDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Criminologia - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosTrabajoSocialDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Trabajo social - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosIndustrialDominical = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ingenieria Industrial - Dominical' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

// 💻 VIRTUALES
export const ConsultarAlumnosSistemasVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ingenieria En Sistemas Computacionales - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDerechoVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Derecho - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosAdministracionVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Administración - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPsicologiaVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Psicologia - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosPedagogiaVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Pedagogia - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosDeporteVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ciencias del deporte y gestion deportiva - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosContaduriaVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Contaduria - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosCriminologiaVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Criminologia - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosTrabajoSocialVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Trabajo social - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};

export const ConsultarAlumnosIndustrialVirtual = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Alumnos WHERE carrera='Ingenieria Industrial - Virtual' AND cuatrimestre>0;");
    res.json(rows);
  } catch (error) {
    console.log(error);
  }
};




//Pendientes por cambiar nombre de funcion y ruta
/* export const ConsultarAlumnosSemestre6  = async(req,res)=>{
	
    try {

        const [rows] = await pool.query('select * from Alumnos where semestre=6;')
        res.json(rows);

    } catch (error) {
        console.log(error)
        
    }
} */


//*DOCENTES
export const SubirCalificaciones= async(req,res) =>{
    try {

        const id=req.params.id;
        console.log(id);

        const {id_materia,parcial_1,parcial_2,parcial_3}=req.body;
    
        const [rows] = await pool.query('INSERT INTO Calificaciones (id_alumno, id_materia, parcial_1, parcial_2, parcial_3) VALUES (?, ?, ?, ?, ?);',[id,id_materia,parcial_1,parcial_2,parcial_3])
        console.log(req.body)
        res.send({
            id_calificacion:rows.insertId,
            id,
            id_materia,
            parcial_1,
            parcial_2,
            parcial_3
        }) 
    } catch (error) {
        console.log(error)
    }
}


//PSICOLOGO

export const ConsultarReportesSeguimientoEmocional = async(req,res)=>{
	
    try {

        const [rows] = await pool.query('SELECT A.id_alumno,A.nombre,A.apellido_paterno,A.apellido_materno,A.semestre, SA.fecha_hora, reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5,reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10,reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15,reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20, reactivo_21, reactivo_22, reactivo_23, reactivo_24 FROM Seguimiento_Academico SA INNER JOIN Alumnos A  on A.id_alumno=SA.id_alumno;')
        res.json(rows);

    } catch (error) {
        console.log(error)
        
    }
}

export const ConsultarReportesSeguimientoEmocionalPorAlumno = async(req,res)=>{
	//porbar el id del URL
    try {
        console.log(req.params.id);
        
        const [rows] = await pool.query('SELECT A.nombre, A.apellido_paterno, A.apellido_materno, SA.fecha_hora, reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5,reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10,reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15,reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20, reactivo_21, reactivo_22, reactivo_23, reactivo_24 FROM Seguimiento_Academico SA INNER JOIN Alumnos A  on A.id_alumno=SA.id_alumno where a.id_alumno=? ',[req.params.id])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows[0]) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
}



//!ALUMNOS

//CONSULTAR PERFILES DE EMPAREJAMIENTO
export const ConsultarPerfilesDeEmparejamiento = async(req,res)=>{
	
    try {

        const [rows] = await pool.query('select A.id_alumno, nombre,apellido_paterno,apellido_materno,semestre,nombre_materia from Alumnos A inner join Perfiles_Emparejamiento PE on A.id_alumno=PE.id_alumno inner join Materias M on PE.id_materia=M.id_materia;')
        res.json(rows);

    } catch (error) {
        console.log(error)
        
    }
}



//CONSULTAR PERFILES DE EMPAREJAMIENTO POR ID
export const ConsultarPerfilesDeEmparejamientoPorId = async(req,res)=>{
	//porbar el id del URL
    try {
        console.log(req.params.id);
        
        const [rows] = await pool.query('select nombre,apellido_paterno,apellido_materno,semestre,nombre_materia from Alumnos A inner join Perfiles_Emparejamiento PE on A.id_alumno=PE.id_alumno inner join Materias M on PE.id_materia=M.id_materia where A.id_alumno=?;',[req.params.id])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows[0]) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
}

//CONSULTAR PERFILES DE EMPAREJAMIENTO POR MATERIA
export const ConsultarPerfilesDeEmparejamientoPorMateria = async(req,res)=>{
	try {
        console.log(req.params.id);
        
        const [rows] = await pool.query('select nombre,apellido_paterno,apellido_materno,semestre,nombre_materia from Alumnos A inner join Perfiles_Emparejamiento PE on A.id_alumno=PE.id_alumno inner join Materias M on PE.id_materia=M.id_materia where M.id_materia=?;',[req.params.id])
        console.log(rows) //prueba de la consulta en la consola
        
        res.json(rows[0]) // prueba en vista
        
        if(rows.length<=0)return res.status(404).json({
            message: "note not found"
        });
    } catch (error) { 
        console.log(error)
    }
   
}


//ENVIAR FORMULARIO DE SEGUIMIENTO EMOCIONAL

//*este se puede enviar siempre y cuandpo exista un alumno
export const EnviarFormulario= async(req,res) =>{

    try {
        const {id_alumno, 
            reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5, 
            reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10, 
            reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15, 
            reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20, 
            reactivo_21, reactivo_22, reactivo_23, reactivo_24, 
            fecha_hora}=req.body;
    
        const [rows] = await pool.query('INSERT INTO Seguimiento_Academico(id_alumno,reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5, reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10,reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15, reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20, reactivo_21, reactivo_22, reactivo_23, reactivo_24, fecha_hora ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NOW());',[id_alumno,reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5,reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10, reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15,reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20,reactivo_21, reactivo_22, reactivo_23, reactivo_24,fecha_hora])
        console.log(req.body)
        res.send({
            id_seguimiento:rows.insertId,
            id_alumno, 
            reactivo_1, reactivo_2, reactivo_3, reactivo_4, reactivo_5, 
            reactivo_6, reactivo_7, reactivo_8, reactivo_9, reactivo_10, 
            reactivo_11, reactivo_12, reactivo_13, reactivo_14, reactivo_15, 
            reactivo_16, reactivo_17, reactivo_18, reactivo_19, reactivo_20, 
            reactivo_21, reactivo_22, reactivo_23, reactivo_24, 
            fecha_hora
        }) 
    } catch (error) {
        console.log(error)
    }
}

export const PruebaForm= async(req,res) =>{

    try {
        const {pregunta1,pregunta2,pregunta3}=req.body;
    
        const [rows] = await pool.query('INSERT INTO form(pregunta1,pregunta2,pregunta3) VALUES (?,?,?);',[pregunta1,pregunta2,pregunta3])
        console.log(req.body)
        res.send({
            pregunta1,
            pregunta2,
            pregunta3
            
        }) 
    } catch (error) {
        console.log(error)
    }
}


export const ConsultarMaterias= async(req,res) =>{

    try {
        const [rows] = await pool.query('select * from Materias;')
        res.json(rows);
        
    } catch (error) {
        console.log(error)
    }
}



