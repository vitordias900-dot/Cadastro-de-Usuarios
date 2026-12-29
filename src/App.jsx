import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import CadastroPage from './pages/CadastroPage'
import UsuariosPage from './pages/UsuariosPage'
import {
  atualizarUsuario,
  buscarUsuarios,
  criarUsuario,
  excluirUsuario
} from './services/usuariosApi'

function App() {
  const [usuarios, setUsuarios] = useState([])
  const [usuarioEmEdicao, setUsuarioEmEdicao] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const usuariosDoBackend = await buscarUsuarios()
        setUsuarios(usuariosDoBackend)
      } catch (error) {
        console.error('Erro ao buscar usuários:', error)
      }
    }

    carregarUsuarios()
  }, [])

  async function salvarUsuario(usuario) {
    try {
      if (usuarioEmEdicao) {
        const usuarioAtualizado = await atualizarUsuario(usuarioEmEdicao._id, usuario)

        setUsuarios(usuariosAtuais =>
          usuariosAtuais.map(usuarioAtual =>
            usuarioAtual._id === usuarioEmEdicao._id ? usuarioAtualizado : usuarioAtual
          )
        )
        setUsuarioEmEdicao(null)
        navigate('/usuarios')
      } else {
        const usuarioCriado = await criarUsuario(usuario)
        setUsuarios(usuariosAtuais => [...usuariosAtuais, usuarioCriado])
      }

      return true
    } catch (error) {
      console.error('Erro ao salvar usuário:', error)
      alert('Não foi possível salvar o usuário. Verifique o console e tente novamente.')
      return false
    }
  }

  async function removerUsuario(id) {
    try {
      await excluirUsuario(id)
      setUsuarios(usuariosAtuais =>
        usuariosAtuais.filter(usuario => usuario._id !== id)
      )
    } catch (error) {
      console.error('Erro ao remover usuário:', error)
      alert('Não foi possível remover o usuário. Tente novamente.')
    }
  }

  function editarUsuario(usuario) {
    setUsuarioEmEdicao(usuario)
    navigate('/')
  }

  return (
    <Routes>
      <Route
        path='/'
        element={
          <CadastroPage
            usuarios={usuarios}
            usuarioEmEdicao={usuarioEmEdicao}
            onSave={salvarUsuario}
          />
        }
      />

      <Route
        path='/usuarios'
        element={
          <UsuariosPage
            usuarios={usuarios}
            onRemove={removerUsuario}
            onEdit={editarUsuario}
          />
        }
      />

      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App