import { useActionState } from "react";

function App()
 {

  const handlesubmit=async (previousdata,formdata)=>{

    let name=formdata.get('name');
    let password=formdata.get('password');
    await new Promise((resolve)=>setTimeout(()=>{
      resolve();
    },2000))
    //console.log("handle submit calles",name,password);

if(name&&password){
  return{
    message:"data submitted",name,password
  }
}
else{
  return{error:'failed to submit,enter proper data',name,password}
}


  }
  const [data, action, pending] = useActionState(handlesubmit,undefined);
console.log(data);
  return (
    <div>
      <h1>action state hook</h1>
      <form action={action}>
        <input    defaultValue={data?.name}type="text" placeholder="enter name" name="name" />
        <br />
        <br />
        <input type="password"    defaultValue={data?.password} placeholder="enter password" name="password" />
        <br />
        <br />
        <button disabled={pending}>submit</button>
<br />
<br />
        {
          data?.error&&<span style={{color:'red'}}>{data?.error}</span>
        }

        {
          data?.message&&<span style={{color:'green'}}>{data?.message}</span>
        }
      </form>

      <h3>{data?.name}</h3>
        <h3>{data?.password}</h3>
    </div>
  );
};

export default App;
