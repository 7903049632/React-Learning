import College from "./user";

function App() {
  const collegeData = [
    {
      name: "IET Alwar",

      city: "Alwar",

      website: "www.iet.com",

      student: [
        {
          name: "Nikita saha",
          age: "21",
          email: "nikita@gmail.com",
        },

        {
          name: "Shourya Saha",
          age: "18",
          email: "shoruaa@gmail.com",
        },

        {
          name: "diskha kumari",
          age: "21",
          email: "diksha@gmail.com",
        },
      ],
    },

    {
      name: "IIT Delhi",
      city: "Delhi",
      website: "www.iit.com",
      student: [
        {
          name: "Nikita saha",
          age: "21",
          email: "nikita@gmail.com",
        },

        {
          name: "Shourya Saha",
          age: "18",
          email: "shoruaa@gmail.com",
        },

        {
          name: "diskha kumari",
          age: "21",
          email: "diksha@gmail.com",
        },
      ],
    },

    {
      name: "KCIET Hisar",
      city: "Hisar",
      website: "www.kciet.com",
      student: [
        {
          name: "Nikita saha",
          age: "21",
          email: "nikita@gmail.com",
        },

        {
          name: "Shourya Saha",
          age: "18",
          email: "shoruaa@gmail.com",
        },

        {
          name: "diskha kumari",
          age: "21",
          email: "diksha@gmail.com",
        },
      ],
    },
  ];

  return (
    <div>
      <h1>Nested looping</h1>
     {
      collegeData.map((college,index)=>(
      <div key={index}>
<College college={college}/>

      </div>

      ))
     }
    </div>
  )
}
export default App;
