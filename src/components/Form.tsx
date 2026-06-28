import React, { useState } from "react"

interface FormData{
    name: string,
    email: string,
    password: string,
}

const Form = () => {

    const [formData, setFormData] = useState<FormData>({
        name:"",
        email: "",
        password: "",
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    }

    const {name, email, password} = formData;

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(formData);
        
    }
    
  return (
    <>
    
        <div className="Container">
            <form onSubmit={handleSubmit}>
                <input type="text"      name="name"     value={name}    onChange={handleChange}    placeholder="Enter name"/>
                <input type="email"     name="email"    value={email}    onChange={handleChange}    placeholder="Enter email"/>
                <input type="password"  name="password" value={password}    onChange={handleChange}    placeholder="Enter password"/>
                <button type="submit">Submit</button>
            </form>

        </div>
        <p>{name}</p>
        <p>{email}</p>
        <p>{password}</p>
    </>
  )
}

export default Form
