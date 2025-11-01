import React from 'react'
import { useForm } from 'react-hook-form';

const App = () => {

const
{
  register,
  handleSubmit,
  watch,
  formState:{errors,isSubmitting },
}=useForm();


 async function onSubmit(data){


  await new Promise((resolve, reject) => {

  setTimeout(resolve,5000);
  
})

  console.log("submitting the form",data)
}

//api call 



  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
<div>

<label>First name:</label>
<input

{...register('firstName',
  {required:true,

  minLength:{value:3, message:'min length atleast 3'},

  maxLength:{value:6,message:'max lenght atleast 6'}})}
  />
  {errors.firstName && <p style={{color:'red'}}>{errors.firstName.message}</p>}
</div>
<br />

<div>

<label>MIDDLE name:</label>
<input {...register('middlename')}/>
</div>

<br />

<div>

<label>last name:</label>
<input {...register('lastname',
{
  pattern:{
    value:/^[A-Za-z]+$/i,
    message:"last name is not per regular expression"
  }
}

)} />

{errors.lastname &&<p style={{color:'red'}}>{errors.lastname.message}</p> }
</div>

<br />

<input type="submit" disabled={isSubmitting} value={isSubmitting?"submiiting":"submit"} />

      </form>

      
    </div>
  )
}

export default App
