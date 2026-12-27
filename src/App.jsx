import './App.css'
import { useState } from 'react'
import UserCard from './components/UserCard'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [sexo, setSexo] = useState('')
  const [date, setDate] = useState('')
  const [cel, setCel] = useState('')
  const [users, setUsers] = useState([])

  const hoje = new Date()
  const dataMaxima = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`

  function handleSubmit(event) {
    event.preventDefault()

    const emailLimpo = email.trim().toLowerCase()

    const emailJaExiste = users.some(user => user.email === emailLimpo)

    if (emailJaExiste) {
      alert('Este e-mail já está cadastrado.')
      return
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: emailLimpo,
      sexo,
      date,
      cel: cel.trim()
    }

    setUsers(usersAnteriores => [...usersAnteriores, newUser])

    setName('')
    setEmail('')
    setSexo('')
    setDate('')
    setCel('')
  }

  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit}>
        <div className='field'>
          <label htmlFor='name'>Nome</label>
          <input
            id='name'
            placeholder='Digite seu nome completo'
            type='text'
            value={name}
            onChange={event => setName(event.target.value)}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='email'>E-mail</label>
          <input
            id='email'
            placeholder='Digite seu e-mail'
            type='email'
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='sexo'>Sexo</label>
          <select
            id='sexo'
            value={sexo}
            onChange={event => setSexo(event.target.value)}
            required
          >
            <option value='' disabled>Selecione o sexo</option>
            <option value='Feminino'>Feminino</option>
            <option value='Masculino'>Masculino</option>
            <option value='Outro'>Outro</option>
            <option value='Prefiro não informar'>Prefiro não informar</option>
          </select>
        </div>

        <div className='field'>
          <label htmlFor='date'>Data de Nascimento</label>
          <input
            id='date'
            type='date'
            lang="pt-BR"
            max={dataMaxima}
            value={date}
            onChange={event => setDate(event.target.value)}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='cel'>Celular</label>
          <input
            id='cel'
            placeholder='(11) 99999-9999'
            type='tel'
            pattern='[0-9()\- ]{10,15}'
            title='(11) 99999-9999'
            value={cel}
            onChange={event => setCel(event.target.value)}
            required
          />
        </div>

        <button type='submit'>Cadastrar</button>
      </form>

      <div className='user-list'>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}

export default App