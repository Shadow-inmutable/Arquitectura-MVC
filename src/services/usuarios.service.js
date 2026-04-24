const usuariosRepository = require('../models/usuarios_repository');

async function findAllUserService() {
  return usuariosRepository.findAllUserRepository();
}

async function findUserByIdService(id) {
  return usuariosRepository.findUserByIdRepository(id);
}

async function createUserService(usuario) {
  return usuariosRepository.createUserRepository(usuario);
}

async function updateUserService(id, usuario) {
  return usuariosRepository.updateUserRepository(id, usuario);
}

async function deleteUserService(id) {
  return usuariosRepository.deleteUserRepository(id);
}

module.exports = {
  findAllUserService,
  findUserByIdService,
  createUserService,
  updateUserService,
  deleteUserService,
};
