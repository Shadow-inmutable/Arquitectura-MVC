const userservice = require('../services/usuarios.service');

async function getAllUserController(req, res, next) {
  try {
    const data = await userservice.findAllUserService();
    res.status(200).json({
      ok: true,
      data,
      memo: 'Controlador para obtener todos los usuarios',
    });
  } catch (error) {
    next(error);
  }
}

async function listaUsuarios(req, res, next) {
  try {
    const usuarios = await userservice.findAllUserService();
    res.render('usuarios', {
      usuarios,
      errorMessage: null,
      successMessage: req.query.success || null,
      formData: {},
      editId: null,
    });
  } catch (error) {
    next(error);
  }
}

async function getUsuarioController(req, res, next) {
  try {
    const usuario = await userservice.findUserByIdService(req.params.id);
    if (!usuario) {
      return res.status(404).json({ ok: false, message: 'Usuario no encontrado' });
    }
    res.status(200).json({ ok: true, data: usuario });
  } catch (error) {
    next(error);
  }
}

async function editarUsuarioForm(req, res, next) {
  try {
    const usuarios = await userservice.findAllUserService();
    const usuario = await userservice.findUserByIdService(req.params.id);
    if (!usuario) {
      return res.redirect('/usuarios?success=Usuario no encontrado');
    }
    res.render('usuarios', {
      usuarios,
      errorMessage: null,
      successMessage: null,
      formData: usuario,
      editId: usuario.id,
    });
  } catch (error) {
    next(error);
  }
}

async function crearUsuario(req, res, next) {
  try {
    const { nombre, correo, telefono } = req.body;
    const trimmedNombre = nombre?.trim();
    const trimmedCorreo = correo?.trim();
    const trimmedTelefono = telefono?.trim();

    if (!trimmedNombre || !trimmedCorreo || !trimmedTelefono) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'Por favor completa nombre, correo y teléfono antes de guardar.',
        formData: { nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
      });
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedCorreo);
    const telefonoValido = /^[0-9+\-\s()]{7,25}$/.test(trimmedTelefono);

    if (!correoValido) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'El correo no tiene un formato válido.',
        formData: { nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
      });
    }

    if (!telefonoValido) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'El teléfono debe tener solo números, espacios y símbolos comunes (+, -, ()).',
        formData: { nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
      });
    }

    await userservice.createUserService({ nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono });
    res.redirect('/usuarios?success=Usuario creado correctamente');
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'Ya existe un usuario con ese correo o teléfono.',
        formData: req.body,
        editId: null,
      });
    }
    next(error);
  }
}

async function actualizarUsuario(req, res, next) {
  try {
    const { nombre, correo, telefono } = req.body;
    const trimmedNombre = nombre?.trim();
    const trimmedCorreo = correo?.trim();
    const trimmedTelefono = telefono?.trim();

    if (!trimmedNombre || !trimmedCorreo || !trimmedTelefono) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'Por favor completa nombre, correo y teléfono antes de actualizar.',
        successMessage: null,
        formData: { id: req.params.id, nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
        editId: req.params.id,
      });
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedCorreo);
    const telefonoValido = /^[0-9+\-\s()]{7,25}$/.test(trimmedTelefono);

    if (!correoValido) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'El correo no tiene un formato válido.',
        successMessage: null,
        formData: { id: req.params.id, nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
        editId: req.params.id,
      });
    }

    if (!telefonoValido) {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'El teléfono debe tener solo números, espacios y símbolos comunes (+, -, ()).',
        successMessage: null,
        formData: { id: req.params.id, nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono },
        editId: req.params.id,
      });
    }

    await userservice.updateUserService(req.params.id, { nombre: trimmedNombre, correo: trimmedCorreo, telefono: trimmedTelefono });
    res.redirect('/usuarios?success=Usuario actualizado correctamente');
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      const usuarios = await userservice.findAllUserService();
      return res.status(400).render('usuarios', {
        usuarios,
        errorMessage: 'Ya existe un usuario con ese correo o teléfono.',
        successMessage: null,
        formData: { id: req.params.id, ...req.body },
        editId: req.params.id,
      });
    }
    next(error);
  }
}

async function eliminarUsuario(req, res, next) {
  try {
    await userservice.deleteUserService(req.params.id);
    res.redirect('/usuarios?success=Usuario eliminado correctamente');
  } catch (error) {
    next(error);
  }
}

async function createApiUserController(req, res, next) {
  try {
    const { nombre, correo, telefono } = req.body;
    if (!nombre || !correo || !telefono) {
      return res.status(400).json({ ok: false, message: 'nombre, correo y telefono son obligatorios' });
    }
    await userservice.createUserService({ nombre, correo, telefono });
    res.status(201).json({ ok: true, message: 'Usuario creado' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ ok: false, message: 'Ya existe un usuario con ese correo o teléfono.' });
    }
    next(error);
  }
}

module.exports = {
  getAllUserController,
  getUsuarioController,
  createApiUserController,
  usuarioController: {
    listaUsuarios,
    editarUsuarioForm,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
  },
};
