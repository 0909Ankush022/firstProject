
function WelcomeFunction() {
  return <h2>Welcome to React (Function Component)</h2>
}
const WelcomeArrow = () => {
  return <h2>Welcome to React (Arrow Function Component)</h2>
}

export default function Program1() {
  return (
    <div>
      <WelcomeFunction />
      <WelcomeArrow />
    </div>
  )
}