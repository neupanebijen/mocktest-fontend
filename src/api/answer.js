import axios from "axios"

const apiUrl = "http://localhost:5000/answer"
// const apiUrl = '/answer'

export const createAnswer = async (testId, studentId) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/createAnswer`,
      data: {
        test: testId,
        student: studentId,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const getAnswer = async (answerId) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/getAnswer`,
      data: {
        answerId: answerId,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const addListening = async (answerId, listening) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/addListening`,
      data: {
        answerId: answerId,
        listening: listening,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const addReading = async (answerId, reading) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/addReading`,
      data: {
        answerId: answerId,
        reading: reading,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const addWriting = async (answerId, writing) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/addWriting`,
      data: {
        answerId: answerId,
        writing: writing,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const addSpeaking = async (answerId, speaking) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/addSpeaking`,
      data: {
        answerId: answerId,
        speaking: speaking,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const getAnswerByTestId = async (testId) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/getAnswerByTestId`,
      data: {
        testId: testId,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}

export const getStudentAnswer = async (studentId) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/getStudentAnswer`,
      data: {
        studentId: studentId,
      },
    })

    return result.data
  } catch (e) {
    return e.toString()
  }
}
