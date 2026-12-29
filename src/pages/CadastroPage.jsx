import { Link } from 'react-router-dom'
import UserForm from '../components/UserForm'

function CadastroPage({ usuarios, usuarioEmEdicao, onSave }) {
  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <UserForm
        key={usuarioEmEdicao?._id ?? 'novo'}
        usuarios={usuarios}
        usuarioEmEdicao={usuarioEmEdicao}
        onSave={onSave}
      />

      <Link className='page-link' to='/usuarios'>
        Ver usuários cadastrados →
      </Link>
    </div>
  )
}

export default CadastroPage