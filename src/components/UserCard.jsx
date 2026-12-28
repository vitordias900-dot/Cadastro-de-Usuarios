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

function pegarIniciais(nome) {
  const partes = nome.trim().split(' ').filter(Boolean)

  if (partes.length === 1) {
    return partes[0][0].toUpperCase()
  }

  const primeira = partes[0][0]
  const ultima = partes[partes.length - 1][0]

  return (primeira + ultima).toUpperCase()
}

function formatarData(data) {
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

function UserCard({ user, onRemove }) {
  return (
    <div className='user-card'>
      <div className='user-card-avatar' aria-hidden='true'>
        {pegarIniciais(user.name)}
      </div>

      <div className='user-card-info'>
        <p>Nome: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Idade: {calcularIdade(user.date)}</p>
        <p>Sexo: {user.sexo}</p>
        <p>Data: {formatarData(user.date)}</p>
        <p>Celular: {user.cel}</p>
      </div>

      <button
        className='user-card-remove'
        type='button'
        onClick={onRemove}
        aria-label={`Remover ${user.name}`}
      >
        Remover
      </button>
    </div>
  )
}

export default UserCard
