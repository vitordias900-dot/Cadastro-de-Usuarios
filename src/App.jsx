import './App.css'
import { useState } from 'react'
import UserCard from './components/UserCard'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [sexo, setSexo] = useState('')
  const [date, setDate] = useState('')
  const [cel, setCel] = useState('')
  const [users, setUsers] = useState([])

  function handleSubmit(event) {
    event.preventDefault()

    const newUser = {
      id: Date.now(),
      name,
      email,
      age,
      sexo,
      date,
      cel
    }

    setUsers([...users, newUser])

    setName('')
    setEmail('')
    setAge('')
    setSexo('')
    setDate('')
    setCel('')
  }

  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder='Nome'
          type='text'
          value={name}
          onChange={event => setName(event.target.value)}
          required
        />

        <input
          placeholder='E-mail'
          type='email'
          value={email}
          onChange={event => setEmail(event.target.value)}
          required
        />

        <input
          placeholder='Idade'
          type='number'
          value={age}
          onChange={event => setAge(event.target.value)}
          required
        />

        <input
          placeholder='Sexo'
          type='text'
          value={sexo}
          onChange={event => setSexo(event.target.value)}
          required
        />

        <input
          placeholder='Data de Nascimento'
          type='date'
          lang="pt-BR"
          value={date}
          onChange={event => setDate(event.target.value)}
          required
        />

        <input
          placeholder='Celular'
          type='tel'
          value={cel}
          onChange={event => setCel(event.target.value)}
          required
        />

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