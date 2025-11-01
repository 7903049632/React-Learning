import React from "react";
import { useRef } from "react";

const App = () => {
  const Userref = useRef(null);
  const passref = useRef(null);

  const handleform = (event) => {
    event.preventDefault();
    const user = document.querySelector("#user").value;
    const password = document.querySelector("#password").value;
    console.log(user, password);
  };

  const handleformref = (event) => {
    event.preventDefault();
    const user = Userref.current.value;
    const password = passref.current.value;
    console.log(user, password);
  };

  return (
    <div>
      <h1>uncontrolled component</h1>

      <form action="" method="post" onSubmit={handleform}>
        <input type="text" id="user" placeholder="enter name" />
        <br />
        <br />
        <input type="password" id="password" placeholder="enter password" />
        <br />
        <br />
        <button>submit</button>
      </form>

      <hr />

      <h1>uncontrolled component with useref</h1>

      <form action="" method="post" onSubmit={handleformref}>
        <input ref={Userref} type="text" id="user" placeholder="enter name" />
        <br />
        <br />
        <input
          ref={passref}
          type="password"
          id="password"
          placeholder="enter password"
        />
        <br />
        <br />
        <button>submit with ref</button>
      </form>
    </div>
  );
};

export default App;
