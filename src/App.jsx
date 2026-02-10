import { useState, useCallback, useEffect, useRef} from "react";

function App() {
  const [length, setLength] = useState(6);
  const [numberTake, setNumberTake] = useState(false);
  const [charTake, setCharTake] = useState(false);
  const [password, setPassword] = useState("");
  const passRef = useRef(null);

  const passwordGen = useCallback(() => { // useCallback optimizes the function by memoizing it, preventing unnecessary re-creations on each render,
  //  which can improve performance, especially when the function is passed as a prop to child components or used in useEffect dependencies.
    let pass = "",
      str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberTake) str += "0123456789";
    if (charTake) str += "!@#$%^&*()_+";

    for (let i = 1; i <= length; i++) {
      let c = Math.floor(Math.random() * str.length);
      pass += str.charAt(c);
    }

    setPassword(pass);
  }, [length, numberTake, charTake, setPassword]);  // The dependencies array [length, numberTake, charTake, setPassword] ensures that the function is re-created only when any of these values change, 
  // which is necessary for the function to work correctly with the current state values.
  
  const copyPassword = useCallback(() => {
    passRef.current?.select();  // use to select the text in the input field, allowing the user to easily copy it to the clipboard.
    //  The optional chaining operator (?.) is used to ensure that the code does not throw an error if passRef.current is null or undefined.
    passRef.current?.setSelectionRange(0,20);
    window.navigator.clipboard.writeText(password); // copy the text to the clipboard using the Clipboard API, which allows web applications to interact with the clipboard for copying and pasting operations.
  },[password])

  useEffect(() =>{  // useEffect is used to perform side effects in functional components, such as fetching data, directly manipulating the DOM, or in this case,
                    //  generating a password whenever the dependencies change.
    passwordGen();
  }, [length, numberTake, charTake, passwordGen])
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-lg shadow-md rounded-lg px-4 py-3 bg-gray-600 text-green-500">
        <h1 className="text-yellow-500 text-center mb-4 whitespace-nowrap text-3xl font-semibold">
          Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none grow bg-white text-black py-1 px-3 rounded-md"
            placeholder="Password"
            readOnly
            ref={passRef}
          />
          <button 
            onClick={copyPassword}
            className="outline-none bg-blue-600 text-white px-3 py-0.5 shrink-0">Copy</button>
        </div>
        <div className="flex text-lg gap-x-2">
          <div className="flex items-center gap-x-1">
            <input 
            type="range" 
            min={6}
            max={20}
            value={length}
            onChange={(e)=>{setLength(Number(e.target.value))}}
            className="cursor-pointer"
            />
            <label>Length:{length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
              type="checkbox" 
              defaultChecked={numberTake}
              id="numberInput"
              onChange={()=>{setNumberTake((prev)=>!prev);}}
            />
            <label>Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            defaultChecked={charTake}
            id="charInput"
            onChange={()=>{setCharTake((prev)=>!prev);}}
             />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App; 