import { useState, useEffect } from "react"
import { writingAnswerModel } from "../../../models/answer.js"

const WritingSection = ({ sectionData, answers, setAnswer }) => {
  // Initialize local state
  const [prompt1Answer, setPrompt1Answer] = useState("")
  const [prompt2Answer, setPrompt2Answer] = useState("")

  // Sync local state with global answers on load if they exist
  useEffect(() => {
    // Only reset to default if answers are empty, otherwise keep existing
    if (!answers || Object.keys(answers).length === 0) {
      setAnswer(writingAnswerModel())
    } else {
      // If we revisit this section, load the saved answers back into the inputs
      if (answers.task1?.answer) setPrompt1Answer(answers.task1.answer)
      if (answers.task2?.answer) setPrompt2Answer(answers.task2.answer)
    }
  }, []) // Empty dependency array is okay here for mount logic

  const addPrompt1Answer = (e) => {
    const newVal = e.target.value
    setPrompt1Answer(newVal)

    // FIX: Do not mutate props directly. Create a copy.
    // Assuming answers structure matches your model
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

    // FIX: Do not mutate props directly.
    setAnswer({
      ...answers,
      task2: {
        ...answers.task2,
        answer: newVal,
      },
    })
  }

  // FIX: If sectionData is completely missing, return generic loading or null
  if (!sectionData) return <div>Loading...</div>

  return (
    <>
      <h4>WritingSection</h4>

      {/* Task 1 */}
      {/* Use optional chaining (?.) to prevent crash if task1 is missing */}
      <h6>1. {sectionData?.task1?.prompt}</h6>

      {/* Added key to map and safe check */}
      {sectionData?.task1?.graph?.map((graph, index) => (
        <p key={index}>Graph</p>
      ))}

      {/* Fix: textArea -> textarea */}
      <textarea
        type="text"
        placeholder="Answer 1"
        value={prompt1Answer}
        onChange={addPrompt1Answer}
      />

      {/* Task 2 */}
      {/* Use optional chaining (?.) to prevent crash if task2 is missing */}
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
