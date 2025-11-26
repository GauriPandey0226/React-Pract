import './App.css'
import Card from './components/Card';
function App() {
  const name=" gauri";
  return (
    <>
    <div>
      <h1 className='bg-blue-300 text-black'>My first react Card</h1>
      <Card  username={name} age={25} />
      
    </div>
    </>
  )
}

export default App