import { useState } from "react"

import PreAuth from "./PreAuth.jsx"

import {
  createAdmin,
  createStudent,
  getAdmin,
  getStudent,
} from "../../api/auth.js"

const Auth = ({ setToken }) => {
  const [isStudent, setIsStudent] = useState(true)
  const [isLogin, setIsLogin] = useState(true)

  const setTokenWithResult = (result) => {
    setToken({
      id: result._id,
      role: result.role,
    })
  }

  const submitFn = async (authVars) => {
    // check if it is student
    if (isStudent) {
      // check if it is login to call the login api
      if (authVars.status === "login") {
        const result = await getStudent(authVars.email, authVars.password)
        if (result !== undefined) {
          // If there is an error in database
          if (result.error) {
            console.log(result.error)
            return
          }
          setTokenWithResult(result)
        }
        return
      }
      // If it is not login
      const result = await createStudent(
        authVars.email,
        authVars.username,
        authVars.password
      )
      if (result !== undefined) {
        // If there is an error in database
        if (result.error) {
          console.log(result.error)
          return
        }
        setTokenWithResult(result)
      }
      return
    }
    // If it is not student
    if (authVars.status === "login") {
      const result = await getAdmin(authVars.email, authVars.password)
      if (result !== undefined) {
        // If there is an error in database
        if (result.error) {
          console.log(result.error)
          return
        }
        setTokenWithResult(result)
      }
      return
    }
    // If it is not login
    const result = await createAdmin(
      authVars.email,
      authVars.username,
      authVars.password
    )
    if (result !== undefined) {
      // If there is an error in database
      if (result.error) {
        console.log(result.error)
        return
      }
      setTokenWithResult(result)
    }
  }

  return (
    <>
      <h1>{isStudent ? "Student Login" : "Admin Login"} </h1>
      <h2>email: a password: a </h2>
      <div>
        <button onClick={() => setIsStudent(true)}>Student</button>
        <button onClick={() => setIsStudent(false)}>Admin</button>
      </div>
      <PreAuth
        submitFn={submitFn}
        isLogin={isLogin}
        changeIsLogin={() => setIsLogin(!isLogin)}
      />
      <div>
        <button onClick={() => setIsLogin(!isLogin)}>
          {!isLogin ? "Login" : "Register"}
        </button>
      </div>
    </>
  )
}

export default Auth

// add validations to the forms
