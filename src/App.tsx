import { useState } from 'react'
import './App.css'
import logoImg from './assets/logo.png'

function App() {
  const [textoFrase, setTextoFrase] = useState('')
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0)

  const allFrases = [
    {
      id: 1,
      nome: 'Motivação',
      frases: [
        'Acredite em si mesmo e você será imparável!',
        'O sucesso é a soma de pequenos esforços repetidos dia após dia.',
        'Não espere por oportunidades, crie-as!',
        'Se você pode sonhar, pode realizar.',
        'Mude seus pensamentos e você mudará seu mundo.'
      ]
    },
    {
      id: 2,
      nome: 'Desmotivação',
      frases: [
        'Além de não ser fácil, ainda é difícil!',
        'Expectativa é igual paçoca, do nada esfarela tudo.',
        'Não se desanime com a derrota de hoje, porque amanhã tem mais.',
        'De longe parece derrotado, de perto parece que está longe.',
        'Por causa de gente como você é que na caixa de ovo vem escrito: "Contém ovo".'
      ]
    }
  ]

  function handleSwitchCategory(index: number) {
    setCategoriaSelecionada(index)
  }

  function gerarFrase() {
    let numeroAleatorio = Math.floor(Math.random() * allFrases[categoriaSelecionada].frases.length)
    setTextoFrase(`"${allFrases[categoriaSelecionada].frases[numeroAleatorio]}"`)
  }

  return (
      <div className='container'>
        <img className='logo' src={logoImg} alt="Logo frases" />

        <h2 className='title'>Categorias</h2>
        <section className='categoryArea'>
          {allFrases.map ( (item, index) => (
            <button 
            key={item.id}
            className='category-button'
            style={{
              borderWidth: item.nome === allFrases [categoriaSelecionada].nome ? 5 : 0,
              borderColor: "#1fa4db"
            }}
            onClick={ () => handleSwitchCategory(index)}
            >
              {item.nome}
            </button>
          ))}
        </section>

        <button className='button-frase'
        onClick={gerarFrase}
        >
          Gerar frase</button>

        {textoFrase !== '' && (
        <h2 className='frase'>{textoFrase}</h2>
        )}

      </div>
  )
}

export default App
