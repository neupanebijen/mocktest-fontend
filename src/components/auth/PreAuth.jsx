import { useState } from "react"

const PreAuth = ({ submitFn, isLogin, changeIsLogin }) => {
  return (
    <>
      {isLogin ? (
        <Login submitFn={submitFn} />
      ) : (
        <Register submitFn={submitFn} />
      )}
    </>
  )
}

const Login = ({ submitFn }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const authVars = {
      status: "login",
      email: email,
      password: password,
    }
    submitFn(authVars)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          name="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input type="Submit" defaultValue="Login" />
      </form>
    </>
  )
}

const Register = ({ submitFn }) => {
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const authVars = {
      status: "register",
      email: email,
      username: username,
      password: password,
    }
    submitFn(authVars)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          name="username"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          name="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input type="Submit" defaultValue="Register" />
      </form>
    </>
  )
}
export default PreAuth
