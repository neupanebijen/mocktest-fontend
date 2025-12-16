import { useState, useEffect } from "react"
import { BrowserRouter } from "react-router-dom"

import AdminDashboard from "./components/admin/Dashboard.jsx"
import StudentDashboard from "./components/student/Dashboard.jsx"
import Auth from "./components/auth/Auth.jsx"
import Logout from "./components/auth/Logout.jsx"

import useToken from "./hooks/useToken.js"

import { getStudentById, getAdminById } from "./api/auth.js"

function App() {
  const { token, setToken, clearToken } = useToken()
  const [userData, setUserData] = useState()

  // Fetch the data to initiate users
  useEffect(() => {
    const fetchData = async (id, role) => {
      // Check to fetch either admin or student
      if (role === "Admin") {
        const result = await getAdminById(id)

        setUserData(result)
        return
      }

      const result = await getStudentById(id)
      setUserData(result)
    }

    // Only run the fetch once token has been assigned
    if (token === null || token === undefined) {
      return
    }
    fetchData(token.id, token.role)
  }, [token])

  console.log("Loggin token:", token)

  if (!token) {
    return <Auth setToken={setToken} setUserData={setUserData} />
  }

  // Show loading until the data has been fetched
  if (userData === undefined || userData === null) {
    return <h1>Data Loading... </h1>
  }

  return (
    <BrowserRouter>
      {userData.role === "Admin" ? (
        <AdminDashboard userData={userData} />
      ) : (
        <StudentDashboard userData={userData} />
      )}
      <Logout clearToken={clearToken} />
    </BrowserRouter>
  )
}

export default App
