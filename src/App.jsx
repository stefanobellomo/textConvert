import { useState } from 'react'

function App() {
  const [phrase, setPhrase] = useState('')

  const handleUpperCase = () => {
    if (phrase !== '') {
      setPhrase(phrase.toUpperCase())
    }
    console.log(phrase);
  }

  const handleLowerCase = () => {
    if (phrase !== '') {
      setPhrase(phrase.toLowerCase())
    }
    console.log(phrase);
  }

  const toTitleCase = (phrase) => {
    return phrase
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }

  const handleInitialUpp = () => {
    if (phrase !== '') {
      setPhrase(toTitleCase(phrase))
    }
    // console.log(phrase);
  }

  const InvertWord = (phrase) =>
    phrase
      .split(' ')
      .reverse()
      .join(' ')

  const handleInvertWord = () => {
    if (phrase !== '') {
      setPhrase(InvertWord(phrase))
    }
  }

  return (
    <>
      <input type="text" value={phrase} onChange={e => setPhrase(e.target.value)} />
      <button onClick={handleUpperCase}>Maiuscolo</button>
      <button onClick={handleLowerCase}>Minuscolo</button>
      <button onClick={handleInitialUpp}>Iniz. maiusc.</button>
      <button onClick={handleInvertWord}>inverti ordine</button>
      <p>{phrase}</p>
    </>
  )
}

export default App
