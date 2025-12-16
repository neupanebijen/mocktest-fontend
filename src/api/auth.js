import axios from "axios"

const apiUrl = "http://localhost:5000/auth"
// const apiUrl = '/auth'

export const createAdmin = async (email, username, password) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/createAdmin`,
    data: {
      email: email,
      username: username,
      password: password,
    },
  })

  return result.data
}

export const createStudent = async (email, username, password) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/createStudent`,
    data: {
      email: email,
      username: username,
      password: password,
    },
  })

  return result.data
}

export const getAdmin = async (email, password) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/getAdmin`,
    data: {
      email: email,
      password: password,
    },
  })

  return result.data
}

export const getStudent = async (email, password) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/getStudent`,
    data: {
      email: email,
      password: password,
    },
  })
  return result.data
}

export const getAdminById = async (id) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/getAdminById`,
    data: {
      id: id,
    },
  })
  return result.data
}

export const getStudentById = async (id) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/getStudentById`,
    data: {
      id: id,
    },
  })
  return result.data
}

// create admin
// create student
// get admin
// get student
