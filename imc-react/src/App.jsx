import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')

  let imc = 0
  let classificacao = ''

  if (altura && peso) {
    imc = (peso / (altura * altura)).toFixed(2)

    if (imc < 18.5) {
      classificacao = 'Magreza'
    } else if (imc < 25) {
      classificacao = 'Normal'
    } else if (imc < 30) {
      classificacao = 'Sobrepeso'
    } else {
      classificacao = 'Obesidade'
    }
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Altura (ex: 1.75)"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
      />

      <input
        type="number"
        placeholder="Peso (ex: 70)"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />

      {imc > 0 && (
        <div className="result">
          <p>IMC: <strong>{imc}</strong></p>
          <p>Classificação: <strong>{classificacao}</strong></p>
        </div>
      )}
    </div>
  )
}

export default App
