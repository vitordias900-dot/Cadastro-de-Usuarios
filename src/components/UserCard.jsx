import './UserCard.css'

function calcularIdade(dataNascimento) {
  const [ano, mes, dia] = dataNascimento.split('-').map(Number)
  const hoje = new Date()

  let idade = hoje.getFullYear() - ano

  const mesAtual = hoje.getMonth() + 1
  const diaAtual = hoje.getDate()

  if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
    idade = idade - 1
  }

  return idade
}

function UserCard({user}){

    return(
        <div className='user-card'>
            <img className='user-card-avatar' src={`https://robohash.org/${user.id}`} alt={`Avatar de ${user.name}`} />
            <div className='user-card-info'>
                <p>Nome: {user.name}</p>
                <p>Email: { user.email}</p>
                <p>Idade: {calcularIdade(user.date)}</p>
                <p>Sexo: {user.sexo}</p>
                <p>Data: {user.date}</p>
                <p>Celular: {user.cel}</p>
            </div>
        </div>
    )
}

export default UserCard