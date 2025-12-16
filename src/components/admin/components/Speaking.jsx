import {useState, useEffect, useMemo} from 'react'
import {Prompt} from 'react-router-dom'

import updateSectionData from '../../../functions/updateSectionData.js'
import {speakingModel, speakingSectionModel, speakingQuestionsModel} from '../../../models/test.js'

const Speaking = ({testData, parentComponent, goBackFn}) => {
	const [speakingData, setSpeakingData] = useState(speakingModel()) 
	const [isDataSaved, setIsDataSaved] = useState(true)

	useEffect(() => {
		if(parentComponent !=='LoadAllQuiz') return; 
		let newSpeakingData = testData.speaking
		setSpeakingData({...newSpeakingData})
	}, [])


	const submitData = async (sections) => {
		let newSpeakingData = speakingData
		newSpeakingData.sections = sections
		const result = await updateSectionData(testData._id, newSpeakingData, 'speaking')

		if(result.success === true || isDataSaved === true) {
			alert('Data Saved')
			setIsDataSaved(true)
		} else{
			alert('Something went wrong while saving the data')
		}
	}

	return(
		<>
			<h3>Create a speaking test</h3>
			<button onClick={() => goBackFn(isDataSaved)}>Back To Sections</button>
			<InnerSections mainSectionData={speakingData.sections} submitData={submitData}/>
		</>
	)
}

export default Speaking

// Components needed
const InnerSections = ({mainSectionData, submitData}) => {
	const [sections, setSections] = useState(mainSectionData)

	useEffect(() => setSections(mainSectionData),[mainSectionData])

	const addSection = () => {
		let newSections = sections
		newSections = [...newSections, speakingSectionModel()]
		setSections([...newSections])

	}

	const saveData = async (section , index) => {
		let newSections = sections
		newSections[index] = section
		setSections([...newSections])
		submitData(newSections)
	}

	const removeSection = (sectionNumber) => {
		let newSections = sections.filter((data, index) => index !== sectionNumber) 
		setSections([...newSections])
		
	}

	// Component for every section
	const sectionComponent = useMemo(() => sections.map((data,index) => 
			<div key={`${index}${data.sectionName}`}>
				<Section 
					sectionData={data} 
					sectionNumber={index}
					saveData={saveData}
					removeSection={removeSection}
				/>
			</div>
		),[sections])

	return(
		<>
			{/*Load all the sections*/}
			{sectionComponent}

			{/*Button to add another section*/}
			<div>
				<button onClick={addSection}>Add a section</button>
			</div>
		</>
	)
}

const Section = ({sectionData, sectionNumber, saveData, removeSection}) => {
	const [sectionName, setSectionName] = useState('')
	const [time, setTime] = useState('')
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
		let questionToAdd = speakingQuestionsModel() 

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

	const addTime = e => {
		setTime(e.target.value)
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
		newSection.time = time
		newSection.questions = questions
		saveData(newSection, sectionNumber)	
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
			<label> 
				Time :  
				<input type="text" value={time} onChange={addTime} name={`${time}`} />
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

const Question = ({question, questionIndex, addPrompt, addCorrectAnswer, addOptions, editOption}) => {
	const onPromptChange = e => {
		addPrompt(questionIndex, e.target.value)
	}

	const onCorrectAnswerChange = e => {
		addCorrectAnswer(questionIndex, e.target.value)
	}

	const addNewOption = e => {
		const newOption = ''
		addOptions(questionIndex, newOption)
	}

	const onOptionChange = (e, index) => {
		let newOptions = question.options
		newOptions[index] = e.target.value
		editOption(questionIndex, newOptions)
	}

	const removeOption = (index) => {
		let newOptions = question.options
		newOptions.splice(index, 1) 
		editOption(questionIndex, newOptions)
	}

	return(
		<div>
			{questionIndex + 1}
			<label>
				Prompt:	
				<input type="text" value={question.prompt} onChange={onPromptChange} name="prompt" />
			</label>

			<div>
				Options: 
				{/*Add options*/}
				<button onClick={addNewOption}>Add Option</button>
				{
					//State form parent component
					question.options.map((option,index) => {
						return(
							<div key={index}>
								{index+1}. 
								<input 
									type="text" 
									value={option} 
									onChange={e => onOptionChange(e,index)}
								/>
								<button onClick={() => removeOption(index)}>Remove Option</button>
							</div>
						)
					})
				}
			</div>
		</div>
	)
}

// Add the ability to save data once all the sections have been removed

// Add groups
// Add questions to the groups
// save the groups data
// add the group to the section
// add the section to the database
