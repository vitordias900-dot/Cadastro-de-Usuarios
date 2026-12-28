import './UserCard.css'

function calcularIdade(dataNascimento) {
  const [ano, mes, dia] = dataNascimento.split('T')[0].split('-').map(Number)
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
  const [ano, mes, dia] = data.split('T')[0].split('-')
  return `${dia}/${mes}/${ano}`
}

function UserCard({ user, onRemove, onEdit }) {
  const nome = user.nome ?? user.name ?? 'Sem nome'
  const dataNascimento = user.dataNascimento
  const idade = user.idade ?? (dataNascimento ? calcularIdade(dataNascimento) : '—')

  return (
    <div className='user-card'>
      <div className='user-card-avatar' aria-hidden='true'>
        {pegarIniciais(nome)}
      </div>

      <div className='user-card-info'>
        <p>Nome: {nome}</p>
        <p>Email: {user.email}</p>
        <p>Idade: {idade}</p>
        <p>Sexo: {user.sexo ?? '—'}</p>
        <p>Data: {dataNascimento ? formatarData(dataNascimento) : '—'}</p>
        <p>Celular: {user.celular ?? '—'}</p>
      </div>

      <div className='user-card-actions'>
        <button
          className='user-card-remove'
          type='button'
          onClick={onRemove}
          aria-label={`Remover ${nome}`}
        >
          Remover
        </button>

        <button
          className='user-card-edit'
          type='button'
          onClick={onEdit}
          aria-label={`Editar ${nome}`}
        >
          Editar
        </button>
      </div>
    </div>
  )
}

export default UserCard
