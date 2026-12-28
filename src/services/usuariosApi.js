import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5500'

export async function buscarUsuarios() {
  const resposta = await axios.get(`${API_URL}/usuarios`)
  return resposta.data
}

export async function criarUsuario(usuario) {
  const resposta = await axios.post(`${API_URL}/usuarios`, usuario)
  return resposta.data
}

export async function atualizarUsuario(id, usuario) {
  const resposta = await axios.put(`${API_URL}/usuarios/${id}`, usuario)
  return resposta.data
}

export async function excluirUsuario(id) {
  await axios.delete(`${API_URL}/usuarios/${id}`)
}
