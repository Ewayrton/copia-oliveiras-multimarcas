
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signinSchema } from "@/schemas/SigninSchema"
import { signin } from "@/services/authService"
import InputForm from "./InputForm"
import { useAuthStore } from "@/store/useAuthStore"
import ButtonForm from "./ButtonForm"

export default function FormSigIn(){
    const {login} = useAuthStore()
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm({
        resolver: zodResolver(signinSchema)
    })

    const onSubmitSignin = async (data)=>{
        signin(data, login)
    }
    
    return (
        <>
            <form onSubmit={handleSubmit(onSubmitSignin)} className="flex flex-col pt-8 pb-8 shadow-md items-center bg-white w-xs rounded-xl">
                <InputForm 
                    label={"email"}
                    type={"text"}
                    placeholder={"jhondoe@example.com"}
                    register={register}
                    name={"email"}
                    error={errors.email}
                />
                <InputForm 
                    label={"Senha"}
                    type={"password"}
                    placeholder={"digite sua senha..."}
                    register={register}
                    name={"password"}
                    error={errors.password}
                />
                <div className="flex flex-col justify-end w-[60%]">
                    <a href="" className="text-xs text-right">esqueci minha senha</a>
                </div>
                <ButtonForm />
            </form>
        </>
    )
}