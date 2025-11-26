import { useState, useCallback, useEffect,useRef} from 'react';

function App() {
   const [length, setlength]=useState(8);
   const [numAllowed, setnumAllow]=useState(false);
   const [charAllow, setcharAllow]=useState(false);
   const [Password, setPassword]=useState();

   //useRef hook
   const passwordRef= useRef(null);

   const passwordGenerator = useCallback( () => {
       let pass = "";
       let str="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

      if (numAllowed) {
        str+="0123456789";

      }
      if(charAllow){
        str+="!@#$%^&*()_+~|><";
      }
      for(let i=1;i<=length;i++){
        let char= Math.floor(Math.random()*str.length +1);
          pass+=str.charAt(char);
      }
      setPassword(pass)

     }, [length,numAllowed,charAllow,setPassword]);

     const  copyPasswordToClipboard =useCallback(() => {
      passwordRef.current?.select();
      window.navigator.clipboard.writeText(Password);
      
     },[Password])

     useEffect(()=>{ passwordGenerator()},[ length,charAllow,numAllowed,passwordGenerator])
   

  return (
    <>
  <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-10 my-8 text-orange-500 bg-gray-700 '>
    <h1 className=' text-white text-center  py-2 my-2'>Password Generator</h1>
    <div className='flex shadow rounded-lg overflow-hidden mb-4'>
      <input type="text" 
      value={Password}
      className='outline-none w-full  bg-white py-1 px-3'
      placeholder='Password'
      ref={passwordRef}
      readOnly />

      <button className='outline-none  bg-blue-700 text-white px-3 py-0.5 transition-transform transform active:scale-95 hover:bg-blue-500 shrink-0'
      onClick={copyPasswordToClipboard}>Copy</button>

    </div>

    <div className='flex text-sm gap-x-2 ' >
      <div className=' flex items-center  gap-x-1 mb-2'>
        <input
         type="range" 
         min={6}
         max={100}
         value={length}
          className='cursor-pointer'
          onChange={(e) => {setlength(e.target.value)}}  //e.target.value captures the current value of the slider.
        />
        <label >Length: {length}</label>
      </div>

      <div className='"flex items-center gap-x-1'>
        <input type="checkbox"
        defaultChecked={numAllowed} 
        id="numberInput"
        onChange={()=>{
          setnumAllow((prev)=>!prev);
        }}/>
        <label htmlFor="numberInput">Numbers</label>
      </div>

      <div className='"flex items-center gap-x-1'>
        <input type="checkbox"
        defaultChecked={charAllow} 
        id="charInput"
        onChange={()=>{
          setcharAllow((prev)=>!prev);
        }}/>
        <label htmlFor="charInput">Characters</label>
      </div>

    </div>

  </div>
      
    </>
  )
}

export default App

