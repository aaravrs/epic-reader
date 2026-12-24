import React from "react";
import { useForm } from "react-hook-form";


function Login(){
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<{ email: string; password: string }>();
    const onSubmit = (data: { email: string; password: string }) => {
        const stored = localStorage.getItem(data.email);
        const userData = stored ? JSON.parse(stored) : null;
        if (userData){
            if (userData.password === data.password){
                console.log(userData.name + " You Are Logged In");
            } else {
                console.log("Email or Password is not matching with our record");
            }
            
        } else{
            console.log("Email or password is not matching our records");
        }
    };
    return (
        <>
            <h2>Login Form</h2>
            <form className="App" onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="email"
                    {...register("email", { required: true })}
                    placeholder="Email"
                />
                {errors.email && <span style={{color : "red" }}>*Email* is mandatory</span>}
                <input
                    type="password"
                    {...register("password", {required: true})}
                    placeholder="Password"
                />
                {errors.password && <span style={{color : "red" }}> *Password* is mandatory</span>}
                <input type="submit" style={{backgroundColor: "#a1eafb"}}/>
                
            </form>
        </>
    )

}

export default Login