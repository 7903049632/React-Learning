import User from "./User";

function App() {
  const userData = [
    {
      name: "anil",
      age: "29",
      email: "anil@gmail.com",
      id: 1
    },

    {
      name: "sam",
      age: "30",
      email: "sam@gmail.com",
      id: 2
    },

    {
      name: "kamal",
      age: "26",
      email: "kamal@gmail.com",
      id: 3
    },
    {
      name: "nikita",
      age: "21",
      email: "nikita@gmail.com",
      id: 4
    },
  ];
  return (
    <div>
<h1>Reuse component</h1>
{
userData.map((user)=>(
    <div key={user.id}>
        <User  user={user}/>
        </div>
))

}

    </div>
  );
}
export default App;
