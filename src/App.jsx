import { useState } from 'react'
import Program1 from './Components/Program1'
import Program2 from './Components/Program2'
import Program3 from './Components/Program3'
import Program4 from './Components/Program4'
import Program5 from './Components/Program5'
import Program6 from './Components/Program6'
import Program7 from './Components/Program7'
import Program8 from './Components/Program8'
import Program9 from './Components/Program9'
import Program10 from './Components/Program10'
import Program11 from './Components/Program11'
import Program12 from './Components/Program12'

const programs = [
  { id: 1, title: 'Welcome (Function and Arrow Component)', component: Program1 },
  { id: 2, title: 'Welcome (Class Component)', component: Program2 },
  { id: 3, title: 'react-icons', component: Program3 },
  { id: 4, title: 'Props', component: Program4 },
  { id: 5, title: 'Button Component', component: Program5 },
  { id: 6, title: 'Button Component with Props', component: Program6 },
  { id: 7, title: 'List using map()', component: Program7 },
  { id: 8, title: 'State and Event Handling', component: Program8 },
  { id: 9, title: 'Counter Application', component: Program9 },
  { id: 10, title: 'Counter Application', component: Program10 },
  { id: 11, title: 'Coustom Hook', component: Program11 },
  { id: 12, title: 'Hello World!!', component: Program12 },
]

function App() {
  const [selected, setSelected] = useState(1)
  const current = programs.find((p) => p.id === selected)
  const CurrentProgram = current.component

  return (
    <div style={{ padding: '20px' }}>
      <h1>React Lab Programs</h1>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {programs.map((p) => (
          <button key={p.id} onClick={() => setSelected(p.id)}>
            Program {p.id}
          </button>
        ))}
      </div>

      <h2>Program {current.id}: {current.title}</h2>
      <CurrentProgram />
    </div>
  )
}

export default App;