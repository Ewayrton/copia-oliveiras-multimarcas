"use client"
import FormSigIn from "@/components/FormSignIn"

export default function SignIn() {
  return (
    <main className="flex h-screen w-screen overflow-hidden">
      <div
        className="relative w-1/2 h-full flex items-center justify-center beige-bg-color load-login"
      >
        <div className="relative z-10">
          <FormSigIn />
        </div>
      </div>

      <div className="w-1/2 h-full flex items-center justify-center bg-white">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-64 object-contain"
        />
      </div>
    </main>
  )
}
