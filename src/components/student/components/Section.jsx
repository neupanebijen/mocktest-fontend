import { useState, useMemo, useRef } from "react"
import useTimer from "../../../hooks/useTimer.js"

import Modal from "@material-ui/core/Modal"
import Paper from "@material-ui/core/Paper"

import Question from "./Question.jsx"
import ShowTime from "./ShowTime.jsx"

import { getAnswerModel } from "../../../models/answer.js"
import getUnanswered from "../../../functions/getUnanswered.js"
import generateTime from "../../../functions/generateTime.js"
import WritingSection from "./WritingSection.jsx"
import RLSection from "./RLSection.jsx"
import SpeakingSection from "./SpeakingSection.jsx"

const Section = ({ sectionData, endSection, sectionName }) => {
  const [sectionToDisplay, setSectionToDisplay] = useState(sectionName)
  const [showModal, setShowModal] = useState(false)
  const unansweredNo = useRef(0)

  // Numberify the time in idk what form
  const sectionTime = useMemo(() => {
    // 1. Handle the 'speaking' case
    if (sectionName === "speaking") {
      return 0
    }

    // 2. Add a safeguard for when sectionData.sectionTime is undefined or null
    if (!sectionData || !sectionData.sectionTime) {
      // Return a default value (e.g., 0) or handle the error gracefully
      console.error("sectionData.sectionTime is missing or undefined.")
      return 0
    }

    // 3. Only proceed with split() if the property is defined
    // The value of sectionData.sectionTime must also be a string here.
    const time = sectionData.sectionTime.split("m")[0] //splitting at the minute mark
    return time * 60 //time is stored in seconds so converting it into seconds
  }, [sectionData, sectionName]) // Make sure dependencies are correct

  // Create a structure for answer and store it
  const [answers, setAnswers] = useState()
  // Set the answer of the quiz
  const setAnswer = (newAnswers) => {
    if (Array.isArray(newAnswers)) {
      setAnswers([...newAnswers])
      return
    }
    setAnswers({ ...newAnswers })
  }

  // Function called after time ends
  const timeEnd = (fromModal = false) => {
    if (sectionName === "speaking" && !fromModal) return
    if (sectionName === "speaking" && fromModal) {
      endSection(sectionName, answers)
    }

    // end the quiz
    let updatedAnswer = answers

    // Generate the time taken
    const timeTakenInSeconds =
      sectionTime -
      (timeObj.hours * 60 + timeObj.minutes * 60 + timeObj.seconds)
    const timeTaken = generateTime(timeTakenInSeconds)

    updatedAnswer = {
      ...updatedAnswer,
      timeTaken: `${timeTaken.hours}hr:${timeTaken.minutes}min:${timeTaken.seconds}sec`,
    }
    endSection(sectionName, updatedAnswer)
  }

  // Submission of the section
  const handleSubmit = () => {
    // Get unanswered questions ---

    // Show you're leaving this section dialog ---
    setShowModal(true)
  }

  // Start the timer and get the remaining time back
  const timeObj = useTimer(sectionTime, timeEnd) //send the time in miliseconds

  // End modal logic
  const handelModalClose = () => {
    setShowModal(false)
  }

  // End Confirmed
  const endConfirmed = () => {
    timeEnd(true)
  }

  return (
    <>
      {/*Section name*/}
      <h2>{sectionData.sectionName}</h2>
      {/*Show Timer*/}
      {sectionName !== "speaking" ? <ShowTime timeObj={timeObj} /> : ""}

      {/*Show data*/}
      {sectionName === "writing" ? (
        <WritingSection
          sectionData={sectionData}
          answers={answers}
          setAnswer={setAnswer}
        />
      ) : (
        ""
      )}
      {sectionName === "listening" ? (
        <RLSection
          sectionData={sectionData}
          sectionName={sectionName}
          answers={answers}
          setAnswers={setAnswers}
        />
      ) : (
        ""
      )}
      {sectionName === "reading" ? (
        <RLSection
          sectionData={sectionData}
          sectionName={sectionName}
          answers={answers}
          setAnswers={setAnswers}
        />
      ) : (
        ""
      )}

      {sectionName === "speaking" ? (
        <SpeakingSection
          sectionData={sectionData}
          answers={answers}
          setAnswers={setAnswers}
        />
      ) : (
        ""
      )}

      {/*Modal Window for pre exit.*/}
      {showModal ? (
        <ModalComponent
          showModal={showModal}
          handelModalClose={handelModalClose}
          unansweredNo={unansweredNo.current}
          timeObj={timeObj}
          endConfirmed={endConfirmed}
          sectionName={sectionName}
        />
      ) : (
        ""
      )}

      {/*Submit button*/}
      <button onClick={handleSubmit}>Submit</button>
    </>
  )
}

const ModalComponent = ({
  showModal,
  handelModalClose,
  unansweredNo,
  timeObj,
  endConfirmed,
  sectionName,
}) => {
  return (
    <Modal open={showModal} onClose={handelModalClose}>
      <Paper>
        <div>
          <p>
            Are you sure you want to end the sections. You have{" "}
            {unansweredNo.current} unanswered questions remaining.
          </p>
          {sectionName !== "speaking" ? <ShowTime timeObj={timeObj} /> : ""}
        </div>
        <button onClick={endConfirmed}>Yes, I'm done</button>
        <button onClick={handelModalClose}>Cancel</button>
      </Paper>
    </Modal>
  )
}

export default Section

// Send the results once the test is complete
// Find a better way to handel time
