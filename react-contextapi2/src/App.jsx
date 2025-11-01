import React, { createContext, useState } from 'react';
import ChildA from './components/ChildA';

// Create context with default value structure
export const themecontext = createContext();

export const usercontext=createContext();

const App = () => {
  const [theme, setTheme] = useState('light');
const[user,setuser]=useState({name:"nikita"});
  return (
<div>
<usercontext.Provider value={user}>
    <themecontext.Provider value={{ theme, setTheme }}>
      <div style={{
        height: '300px',
        width: '200px',
        border: '1px solid black',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme === 'light' ? 'beige' : 'black',
        color: theme === 'light' ? 'black' : 'white'
      }}>
        <ChildA />
      </div>
    </themecontext.Provider>
    </usercontext.Provider>
    </div>
  );
};

export default App;
