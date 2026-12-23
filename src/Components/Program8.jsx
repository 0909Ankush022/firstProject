import { useState } from 'react'

export default function Program8() {
  const [message, setMessage] = useState('Hello! Click the button.')

  return (
    <div>
      <h3>{message}</h3>
      <button onClick={() => setMessage('You clicked the button!')}>
        Change Message
      </button>
    </div>
  )
}