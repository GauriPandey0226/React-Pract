import { useState } from "react"

const App = () => {
  const [color, setColor] = useState("black")

  return (
    <div 
      className="w-screen h-screen duration-200 flex justify-between" 
      style={{ height: "100vh" ,backgroundColor: color}}
    >
      <div className="fixed flex flex-wrap justify-center bg-white rounded-2xl bottom-12 inset-x-0 mx-2.5 px-5"  style={{ color:"white" , margin:"20px",padding:"5px"}}>
        <div className="flex flex-wrap gap-2 bg-white px-3 py-3 rounded-2xl" >
          <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "red"}}
          >
            Red
          </button>
          
          <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "green"}}
          >
            Green
          </button>

          <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "yellow"}}
          >
            Yellow
          </button>

          <button
            onClick={() => setColor("pink")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "pink"}}
          >
            Pink
          </button>
          
          <button
            onClick={() => setColor("olive")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "olive"}}
          >
            Olive
          </button>

          <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "black"}}
          >
            Black
          </button>
        </div>
      </div>
    </div>
  )
}

export default App