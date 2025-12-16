import {useState, useEffect} from 'react' 
import {Prompt} from 'react-router-dom'

import Question from './Question.jsx'

import {questionModel} from '../../../models/quiz.js'

const Section = ({sectionData, sectionNumber, saveData, removeSection}) => {
	const [sectionName, setSectionName] = useState('')
	const [questions, setQuestions] = useState([])
	
	// To warn user if they try to exit without saving
	const [dataSaved, setDataSaved] = useState(true)

	// Set initial values on loading the section
	useEffect(() => {
		setSectionName(sectionData.sectionName)
		setQuestions(sectionData.questions)
	}, [])


	// Questions functions
	const addQuestion = () => {
		let questionToAdd = questionModel() 

		// Functions to change the data. Should probably be  using state. 
		setQuestions([...questions, questionToAdd])
		setDataSaved(false)	
	}

	const removeQuestion = index => {
		let newQuestions = questions
		newQuestions.splice(index, 1)
		setQuestions([...newQuestions])
		setDataSaved(false)	
	}

	// Functions to set the value of questions
	const addPrompt = (questionNumber, value) => {
		let newQuestions = questions
		newQuestions[questionNumber].prompt = value
		setQuestions([...newQuestions]) 
		setDataSaved(false)	
	}

	const addCorrectAnswer = (questionNumber, value) => {
		let newQuestions = questions
		newQuestions[questionNumber].correctAnswer = value
		setQuestions([...newQuestions]) 
		setDataSaved(false)	
	}

	const addOptions = (questionNumber, option) => {
		let newQuestions = questions
		newQuestions[questionNumber].options.push(option)
		setQuestions([...newQuestions])
		setDataSaved(false)	
	}

	const editOption = (questionNumber, options) => {
		let  newQuestions = questions
		newQuestions[questionNumber].options = options
		setQuestions([...newQuestions])
		setDataSaved(false)	
	}

	const addSectionName = e => {
		setSectionName(e.target.value)
		setDataSaved(false)	
	}

	const addSectionTime = e => {
		setDataSaved(false)	
	}

	// Creating individual question with value insertion functions
	const questionsComponent = questions.map((question,index) => (
		<div key={index}>
			<Question 
				question={question}
				questionIndex={index}  
				addPrompt={addPrompt}
				addCorrectAnswer={addCorrectAnswer}
				addOptions={addOptions}
				editOption={editOption}
			/>
			<button onClick={() => removeQuestion(index)}>Remove Question</button>
		</div>
	))

	// Save the data
	const saveSection = () => {
		const newSection = sectionData
		newSection.sectionName = sectionName
		newSection.questions = questions
		saveData(sectionData, sectionNumber)	
		setDataSaved(true)	
	}

	// Remove the section
	const deleteSection = () => {
		removeSection(sectionNumber)	
	}

	return(
		<>

			{/*Section Data Insertion*/}
			<label> 
				Section Name :  
				<input type="text" value={sectionName} onChange={addSectionName} name={`${sectionName}`} />
			</label>
			<button onClick={addQuestion}>Add Question</button>

			{/*Questions*/}
			{questionsComponent}

			<button onClick={saveSection}>Save data</button>
			<button onClick={deleteSection}>Remove Section</button>
			
			{/*Show prompt if data not saved*/}
			<Prompt
				when={!dataSaved}
				message={"You have unsaved Changes, Are you sure you want to leave"}
			/>
		</>
	)
}

export default Section

// Add groups
// Add questions to the groups
// save the groups data
// add the group to the section
// add the section to the database
