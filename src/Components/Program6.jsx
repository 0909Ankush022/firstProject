function MyButton(props) {
  return <button>{props.label}</button>
}

export default function Program6() {
  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <MyButton label="Submit" />
      <MyButton label="Cancel" />
      <MyButton label="Save" />
    </div>
  )
}