
import './App.css'
import { useState } from 'react'

function App() {

  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [age, setAge] = useState()
  const [sexo, setSexo] = useState()
  const [date, setDate] = useState()
  const [cel, setCel] = useState()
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
      cel,
      users
    }

    setUsers([...users, newUser])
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
        />

        <input 
          placeholder='E-mail' 
          type='email'
          value={email}
          onChange={event => setEmail(event.target.value)}
        />

        <input 
          placeholder='Idade'
          type='number'
          value={age}
          onChange={event => setAge(event.target.value)}
        />

        <input 
          placeholder='Sexo' 
          type='text'
          value={sexo}
          onChange={event => setSexo(event.target.value)}
        />

        <input 
          placeholder='Data de Nascimento' 
          type='date'
          lang="pt-BR"
          value={date}
          onChange={event => setDate(event.target.value)}
        />

        <input 
          placeholder='Celular'
          type='tel'
          value={cel}
          onChange={event => setCel(event.target.value)}
        
        />

          <button type='submit'>Cadastrar</button>

      </form>

      <div className='User-List'>

        {users.map((user) => (
          <div key={user.id}>
             <p>{user.name}</p>
              <p>{user.email}</p>
              <p>{user.age}</p>
              <p>{user.sexo}</p>
              <p>{user.date}</p>
              <p>{user.cel}</p>
          </div>
         

        ) )}
        
      </div>

    </div>
    
  )
}

export default App
