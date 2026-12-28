import { useState } from 'react'

const formularioVazio = {
  nome: '',
  email: '',
  sexo: '',
  dataNascimento: '',
  celular: ''
}

function formatarCelular(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11)

  if (numeros.length === 0) return ''
  if (numeros.length <= 2) {
    return numeros.length === 2 ? `(${numeros})` : `(${numeros}`
  }

  const ddd = numeros.slice(0, 2)
  const numero = numeros.slice(2)

  if (numero.length <= 5) return `(${ddd}) ${numero}`

  return `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`
}

function criarFormularioInicial(usuario) {
  if (!usuario) return formularioVazio

  return {
    nome: usuario.nome ?? '',
    email: usuario.email ?? '',
    sexo: usuario.sexo ?? '',
    dataNascimento: usuario.dataNascimento?.split('T')[0] ?? '',
    celular: usuario.celular ?? ''
  }
}

function UserForm({ usuarios, usuarioEmEdicao, onSave }) {
  const [formulario, setFormulario] = useState(() =>
    criarFormularioInicial(usuarioEmEdicao)
  )

  const hoje = new Date()
  const dataMaxima = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`

  function atualizarCampo(campo, valor) {
    setFormulario(formularioAtual => ({ ...formularioAtual, [campo]: valor }))
  }

  function mostrarMensagem(event, mensagem) {
    event.currentTarget.setCustomValidity(mensagem)
  }

  function limparMensagem(event) {
    event.currentTarget.setCustomValidity('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const usuario = {
      nome: formulario.nome.trim(),
      email: formulario.email.trim().toLowerCase(),
      sexo: formulario.sexo,
      dataNascimento: formulario.dataNascimento,
      celular: formulario.celular.trim()
    }

    const emailJaExiste = usuarios.some(
      usuarioExistente =>
        usuarioExistente.email === usuario.email &&
        usuarioExistente._id !== usuarioEmEdicao?._id
    )

    if (emailJaExiste) {
      alert('Este e-mail já está cadastrado.')
      return
    }

    const salvou = await onSave(usuario)

    if (salvou) setFormulario(formularioVazio)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className='field'>
        <label htmlFor='nome'>Nome</label>
        <input
          id='nome'
          type='text'
          placeholder='Nome completo'
          value={formulario.nome}
          onChange={event => atualizarCampo('nome', event.target.value)}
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
          value={formulario.email}
          onChange={event => atualizarCampo('email', event.target.value)}
          onInvalid={event => mostrarMensagem(event, 'Preencha um e-mail válido.')}
          onInput={limparMensagem}
          required
        />
      </div>

      <div className='field'>
        <label htmlFor='sexo'>Sexo</label>
        <select
          id='sexo'
          value={formulario.sexo}
          onChange={event => {
            atualizarCampo('sexo', event.target.value)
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
        <label htmlFor='dataNascimento'>Data de nascimento</label>
        <input
          id='dataNascimento'
          type='date'
          value={formulario.dataNascimento}
          max={dataMaxima}
          onChange={event => atualizarCampo('dataNascimento', event.target.value)}
          onInvalid={event => mostrarMensagem(event, 'Informe a data de nascimento.')}
          onInput={limparMensagem}
          required
        />
      </div>

      <div className='field'>
        <label htmlFor='celular'>Celular</label>
        <input
          id='celular'
          type='tel'
          inputMode='numeric'
          placeholder='(16) 99999-9999'
          value={formulario.celular}
          pattern='\(?[0-9]{2}\)? ?9[0-9]{4}-?[0-9]{4}'
          title='Digite um celular válido'
          maxLength={15}
          onChange={event => atualizarCampo('celular', formatarCelular(event.target.value))}
          onInvalid={event => mostrarMensagem(event, 'Digite um celular válido.')}
          onInput={limparMensagem}
          required
        />
      </div>

      <button type='submit'>
        {usuarioEmEdicao ? 'Salvar alterações' : 'Cadastrar'}
      </button>

    </form>
  )
}

export default UserForm
