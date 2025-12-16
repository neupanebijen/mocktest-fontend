import axios from "axios"

const apiUrl = "http://localhost:5000/test"
// const apiUrl = '/test'

export const createQuiz = async (quizName) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/createTest`,
    data: {
      testName: quizName,
    },
  })

  // Use this data to directly tap into a new section
  return result.data
}

export const removeQuiz = async (testId) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/removeTest`,
    data: {
      testId: testId,
    },
  })

  // Use this data to directly tap into a new section
  return result.data
}

export const addListening = async (testId, listening) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/addListening`,
    data: {
      testId: testId,
      listening: listening,
    },
  })

  if (result.data.nModified === 1) {
    return { success: true }
  }

  return { success: false }
}

export const addReading = async (testId, reading) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/addReading`,
    data: {
      testId: testId,
      reading: reading,
    },
  })

  if (result.data.nModified === 1) {
    return { success: true }
  }

  return { success: false }
}

export const addWriting = async (testId, writing) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/addWriting`,
    data: {
      testId: testId,
      writing: writing,
    },
  })

  if (result.data.nModified === 1) {
    return { success: true }
  }

  return { success: false }
}

export const addSpeaking = async (testId, speaking) => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/addSpeaking`,
    data: {
      testId: testId,
      speaking: speaking,
    },
  })

  if (result.data.nModified === 1) {
    return { success: true }
  }

  return { success: false }
}

export const getQuizzes = async () => {
  const result = await axios({
    method: "post",
    url: `${apiUrl}/getAllTest`,
  })

  return result.data
}

export const getQuiz = async (quizId) => {
  try {
    const result = await axios({
      method: "post",
      url: `${apiUrl}/getTest`,
      data: {
        testId: quizId,
      },
    })

    return result.data[0]
  } catch (e) {
    return e.toString
  }
}
