import { useEffect, useState } from 'react'
import './App.css'
import UserCard from './components/UserCard'
import UserForm from './components/UserForm'
import {
  atualizarUsuario,
  buscarUsuarios,
  criarUsuario,
  excluirUsuario
} from './services/usuariosApi'

function App() {
  const [usuarios, setUsuarios] = useState([])
  const [usuarioEmEdicao, setUsuarioEmEdicao] = useState(null)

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

  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <UserForm
        key={usuarioEmEdicao?._id ?? 'novo'}
        usuarios={usuarios}
        usuarioEmEdicao={usuarioEmEdicao}
        onSave={salvarUsuario}
      />

      <div className='user-list'>
        {usuarios.map(usuario => (
          <UserCard
            key={usuario._id}
            user={usuario}
            onRemove={() => removerUsuario(usuario._id)}
            onEdit={() => setUsuarioEmEdicao(usuario)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
