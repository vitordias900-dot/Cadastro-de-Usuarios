import { Link } from 'react-router-dom'
import UserCard from '../components/UserCard'

function UsuariosPage({ usuarios, onRemove, onEdit }) {
  return (
    <div className='app'>
      <Link className='page-link' to='/'>
        ← Voltar para o cadastro
      </Link>

      <h1>Usuários Cadastrados</h1>

      {usuarios.length === 0 ? (
        <p className='empty-message'>Nenhum usuário cadastrado ainda.</p>
      ) : (
        <div className='user-list'>
          {usuarios.map(usuario => (
            <UserCard
              key={usuario._id}
              user={usuario}
              onRemove={() => onRemove(usuario._id)}
              onEdit={() => onEdit(usuario)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default UsuariosPage