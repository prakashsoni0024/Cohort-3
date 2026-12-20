import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

const App = () => {
  const { handleSubmit, register } = useForm();

  const submitHandler = async (data) => {
       console.log(data)

       const formData = new FormData();
       formData.append("name", data.name);
       formData.append("email", data.email);
       
       for (let i = 0; i < data.image.length; i++) {
        formData.append("image", data.image[i]);
       }

       await axios.post("http://localhost:3000/user/create", formData, {withCredentials: true})
  }
  return (
    <div>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input {...register("name")} type="text" placeholder='enter your name' />
        <br />
        <input {...register("email")} type="text" placeholder='enter your email' />
        <br />
        <input {...register("image")} multiple type="file" placeholder='upload a file' />
        <br />
        <input type="submit" />
      </form>
    </div>
  )
}

export default App
