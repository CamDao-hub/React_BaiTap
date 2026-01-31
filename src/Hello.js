import './Hello.css'

const Hello = ()=>{
    const name = 'AnhNN'
    const student = {
        studentID: 'ST01',
        name: 'Dao'
    }
return (
    <div>
        <h2 className='hello-header'>Hello</h2>
        <button style={{backgroundColor: 'red'}}></button>
        <hr />

        <h3>Name: {name}</h3>
        <h3>studentID: {student.studentID}</h3>
    </div>
)
}

export default Hello;