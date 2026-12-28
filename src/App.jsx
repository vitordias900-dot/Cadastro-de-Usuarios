import { useState, useEffect } from 'react'
import './App.css'
import UserCard from './components/UserCard'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5500'

function formatarCelular(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11)

  if (numeros.length === 0) return ''

  if (numeros.length <= 2) {
    return numeros.length === 2 ? `(${numeros})` : `(${numeros}`
  }

  const ddd = numeros.slice(0, 2)
  const numero = numeros.slice(2)

  if (numero.length <= 5) {
    return `(${ddd}) ${numero}`
  }

  return `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`
}

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [sexo, setSexo] = useState('')
  const [date, setDate] = useState('')
  const [cel, setCel] = useState('')
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function buscarUsuarios() {
      try {
        const resposta = await axios.get(`${API_URL}/usuarios`)

        setUsers(resposta.data)
      } catch (error) {
        console.error('Erro ao buscar usuários:', error)
      }
    }

    buscarUsuarios()
  }, [])

  const hoje = new Date()
  const dataMaxima = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`

  function mostrarMensagem(event, mensagem) {
    event.currentTarget.setCustomValidity(mensagem)
  }

  function limparMensagem(event) {
    event.currentTarget.setCustomValidity('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const emailLimpo = email.trim().toLowerCase()
    const emailJaExiste = users.some(user => user.email === emailLimpo)

    if (emailJaExiste) {
      alert('Este e-mail já está cadastrado.')
      return
    }

    const novoUsuario = {
      nome: name.trim(),
      email: emailLimpo,
      sexo,
      dataNascimento: date,
      celular: cel.trim()
    }

    try {
      const resposta = await axios.post(`${API_URL}/usuarios`, novoUsuario)

      setUsers(usuariosAnteriores => [...usuariosAnteriores, resposta.data])

      setName('')
      setEmail('')
      setSexo('')
      setDate('')
      setCel('')
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error)

      alert('Não foi possível cadastrar o usuário. Verifique o console e tente novamente.')
    }
  }

  async function removerUsuario(id) {
    try {
      await axios.delete(`${API_URL}/usuarios/${id}`)

      setUsers(usuariosAtuais =>
        usuariosAtuais.filter(user => user._id !== id))
    } catch (error) {
      console.error('Erro ao remover usuário:', error)

      alert('Não foi possível remover o usuário. Tente novamente.')
    }
  }

  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit}>
        <div className='field'>
          <label htmlFor='name'>Nome</label>
          <input
            id='name'
            type='text'
            placeholder='Nome completo'
            value={name}
            onChange={event => setName(event.target.value)}
            onInvalid={event => mostrarMensagem(event, 'Preencha o nome.')}
            onInput={limparMensagem}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='email'>E-mail</label>
          <input
            id='email'
            type='email'
            placeholder='Digite seu e-mail'
            value={email}
            onChange={event => setEmail(event.target.value)}
            onInvalid={event => mostrarMensagem(event, 'Preencha um e-mail válido.')}
            onInput={limparMensagem}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='sexo'>Sexo</label>
          <select
            id='sexo'
            value={sexo}
            onChange={event => {
              setSexo(event.target.value)
              limparMensagem(event)
            }}
            onInvalid={event => mostrarMensagem(event, 'Selecione o sexo.')}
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
          <label htmlFor='date'>Data de nascimento</label>
          <input
            id='date'
            type='date'
            value={date}
            max={dataMaxima}
            onChange={event => setDate(event.target.value)}
            onInvalid={event => mostrarMensagem(event, 'Informe a data de nascimento.')}
            onInput={limparMensagem}
            required
          />
        </div>

        <div className='field'>
          <label htmlFor='cel'>Celular</label>
          <input
            id='cel'
            type='tel'
            inputMode='numeric'
            placeholder='(16) 99999-9999'
            value={cel}
            pattern='\(?[0-9]{2}\)? ?9[0-9]{4}-?[0-9]{4}'
            title='Digite um celular válido'
            maxLength={15}
            onChange={event => setCel(formatarCelular(event.target.value))}
            onInvalid={event => mostrarMensagem(event, 'Digite um celular válido')}
            onInput={limparMensagem}
            required
          />
        </div>

        <button type='submit'>Cadastrar</button>
      </form>

      <div className='user-list'>
        {users.map(user => (
          <UserCard
            key={user._id}
            user={user}
            onRemove={() => removerUsuario(user._id)}
          />
        ))}
      </div>
    </div>
  )
}

export default App