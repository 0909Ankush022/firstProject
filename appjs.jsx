import { useState } from 'react'

function App() {
  const [name, setName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    alert('Submitted: ' + name)
  }

  return (
    <div>
      <h1>Enter your name</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App