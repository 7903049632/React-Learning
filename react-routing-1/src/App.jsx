import Dashboard from './Dashboard';
import Home from './Home';
import About from './About';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './Navbar';
import ParamComp from './ParamComp';
import Coursed from './Coursed';
import Mocktest from './Mocktest';
import Reports from './Reports';
import Notfound from './Notfound';
const router = createBrowserRouter(
  [
{path:"/",
  element:<div>
    <Navbar/>
    <Home />
  </div>

},

{
  path:"/about",
  element:<About/>
},

{
  path:"/dashboard",
  element:
    <Dashboard />
  
  ,
  
  

  children:[
    {path:"courses",
      element:<Coursed/>
    },
    
    {
      path:"mock-test",
      element:<Mocktest/>
    }
    ,
    {
      path:"reports",
      element:<Reports/>
    }
  ]
}
,
{
  path:"/student/:id",
  element:<div>
    <Navbar/>
    <ParamComp/>
  </div>
},

{
  path:"*",
  element:<Notfound/>
}

  ]
);

function App(){
  return(
    <div>

<RouterProvider router ={router} />

    </div>
  )
}
export default App;


