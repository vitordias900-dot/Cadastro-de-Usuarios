
import './App.css'

function App() {
 

  return (
    
    <div className='app'>
     <h1>Cadastro de Usuários</h1>

      <form>
        <input 
          placeholder='Nome' 
          type='text'
        />

        <input 
          placeholder='E-mail' 
          type='email'
        />

        <input 
          placeholder='Idade'
          type='number'
        />

        <input 
          placeholder='Sexo' 
          type='text'
        />

        <input 
          placeholder='Data de Nascimento' 
          type='date'
          lang="pt-BR"
        />

        <input 
          placeholder='Celular'
          type='tel'
        
        />

          <button type='submit'>Cadastrar</button>

      </form>

      <div className='User-List'>
        <p>Usuários Cadastrados</p>
      </div>





    </div>

    
    
  )
}

export default App
