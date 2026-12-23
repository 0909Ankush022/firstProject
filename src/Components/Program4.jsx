function Student(props) {
  return (
    <div>
      <h3>Name: {props.name}</h3>
      <p>Branch: {props.branch}</p>
      <p>Year: {props.year}</p>
    </div>
  )
}

export default function Program4() {
  return (
    <div>
      <Student name="Ankush" branch="IT" year="2nd" />
      <Student name="Ragini" branch="ECE" year="2nd" />
    </div>
  )
}