import { useState, useEffect } from "react"
import { writingAnswerModel } from "../../../models/answer.js"

const WritingSection = ({ sectionData, answers, setAnswer }) => {
  const [prompt1Answer, setPrompt1Answer] = useState("")
  const [prompt2Answer, setPrompt2Answer] = useState("")

  useEffect(() => {
    if (!answers || Object.keys(answers).length === 0) {
      setAnswer(writingAnswerModel())
    } else {
      if (answers.task1?.answer) setPrompt1Answer(answers.task1.answer)
      if (answers.task2?.answer) setPrompt2Answer(answers.task2.answer)
    }
  }, [])

  const addPrompt1Answer = (e) => {
    const newVal = e.target.value
    setPrompt1Answer(newVal)

    setAnswer({
      ...answers,
      task1: {
        ...answers.task1,
        answer: newVal,
      },
    })
  }

  const addPrompt2Answer = (e) => {
    const newVal = e.target.value
    setPrompt2Answer(newVal)

    setAnswer({
      ...answers,
      task2: {
        ...answers.task2,
        answer: newVal,
      },
    })
  }

  if (!sectionData) return <div>Loading...</div>

  return (
    <>
      <h4>WritingSection</h4>

      <h6>1. {sectionData?.task1?.prompt}</h6>

      {sectionData?.task1?.graph?.map((graph, index) => (
        <p key={index}>Graph</p>
      ))}

      <textarea
        type="text"
        placeholder="Answer 1"
        value={prompt1Answer}
        onChange={addPrompt1Answer}
      />

      <h6> 2. {sectionData?.task2?.prompt}</h6>

      <textarea
        type="text"
        placeholder="Answer 2"
        value={prompt2Answer}
        onChange={addPrompt2Answer}
      />
    </>
  )
}

export default WritingSection
