import { Component, useState, useEffect } from 'react'

function TimerFunction() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    console.log('Mounted')
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => {
      console.log('Unmounted')
      clearInterval(id)
    }
  }, [])
  useEffect(() => {
    console.log('Updated', seconds)
  }, [seconds])
  return <h3>Function Timer: {seconds}</h3>
}

class TimerClass extends Component {
  state = { seconds: 0 }
  componentDidMount() {
    console.log('Mounted')
    this.id = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 })
    }, 1000)
  }
  componentDidUpdate() {
    console.log('Updated', this.state.seconds)
  }
  componentWillUnmount() {
    console.log('Unmounted')
    clearInterval(this.id)
  }
  render() {
    return <h3>Class Timer: {this.state.seconds}</h3>
  }
}

function Program10() {
  return (
    <div>
      <h2>React Lifecycle: </h2>
      <TimerClass />
      <TimerFunction />
    </div>
  )
}

export default Program10