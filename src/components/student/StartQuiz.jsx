import { useState, useEffect, useRef, useMemo } from "react"

import Section from "./components/Section"
import WritingSection from "./components/WritingSection.jsx"

import { createAnswer, updateAnswer } from "../../api/answer.js"
import {
  listeningEnd,
  readingEnd,
  writingEnd,
  speakingEnd,
} from "../../functions/updateAnswersData.js"

const StartQuiz = ({ quizData, userData, endQuiz }) => {
  const [sectionDisplayNumber, setSectionDisplayNumber] = useState(0)
  const answerData = useRef()

  // logic to find out the last section remove later
  const [lastSection, setLastSection] = useState(false)

  const SECTIONS = {
    listening: "listening",
    reading: "reading",
    writing: "writing",
    speaking: "speaking",
  }

  // Create an answer and load it into state
  useEffect(() => {
    const getAnswer = async () => {
      try {
        const result = await createAnswer(quizData._id, userData._id)

        answerData.current = result
        return result
      } catch (e) {
        console.log(e)
      }
    }
    getAnswer()
  }, [])

  const endSection = async (sectionName, answer) => {
    console.log(answer)
    // update the answer in the database
    let result
    switch (sectionName) {
      case SECTIONS.listening:
        console.log(answerData.current._id)
        console.log(answer)
        result = await listeningEnd(answerData.current._id, answer)
      case SECTIONS.reading:
        result = await readingEnd(answerData.current._id, answer)
      case SECTIONS.writing:
        result = await writingEnd(answerData.current._id, answer)
      case SECTIONS.speaking:
        result = await speakingEnd(answerData.current._id, answer)
    }

    // +1 to load the next section
    setSectionDisplayNumber(sectionDisplayNumber + 1)

    // End if last Section
    if (sectionDisplayNumber >= 4) {
      console.log("quiz end called")
      endQuiz()
      return
    }
  }

  if (sectionDisplayNumber === 0) {
    return (
      <Section
        key="0"
        sectionData={quizData.listening}
        endSection={endSection}
        sectionName={SECTIONS.listening}
      />
    )
  } else if (sectionDisplayNumber === 1) {
    return (
      <Section
        key="1"
        sectionData={quizData.reading}
        endSection={endSection}
        sectionName={SECTIONS.reading}
      />
    )
  } else if (sectionDisplayNumber === 2) {
    return (
      <Section
        key="2"
        sectionData={quizData.writing}
        endSection={endSection}
        sectionName={SECTIONS.writing}
      />
    )
  } else if (sectionDisplayNumber === 3) {
    return (
      <Section
        key="3"
        sectionData={quizData.speaking}
        endSection={endSection}
        sectionName={SECTIONS.speaking}
      />
    )
  }

  return (
    <>
      <h1>End of Quiz</h1>
    </>
  )
}

export default StartQuiz

// Get started with speaking, speaking answer model,
// Listening with listening answer model, add Sections logic
