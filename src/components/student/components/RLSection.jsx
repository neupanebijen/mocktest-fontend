// Section for both reading and listening as they have the same data
// Since i made listening first it is named in terms of listening

import {useState, useEffect, useMemo} from 'react'

import {listeningModel, listeningAnswerModel} from '../../../models/answer.js'
import createAnswers from '../../../functions/createAnswers.js'

const RLSection = ({sectionData, sectionName, answers, setAnswers}) => {
	const sections = sectionData.sections
	const [activeSectionIndex, setActiveSectionIndex] = useState(0)

	//To take care of answers
	const [listening, setListening] = useState(listeningModel())
	const [listeningAnswers, setListeningAnswers] = useState([...createAnswers(sectionData)])
	// Change inner sections
	const goNext = index => {
		setActiveSectionIndex(index + 1)
	}

	const goPrev = index => {
		setActiveSectionIndex(index - 1)
	}

	const addAnswers = (answers) => {
		let newListening = listening
		newListening.answers = answers

		setListening({...newListening})
		setAnswers(newListening)
	}

	// Components from all the inner sections
	const innerSections = sections.map((data, index) => (
		<InnerSection 
			key={index}
			data={data}
			index={index}
			goNext={goNext}
			goPrev={goPrev}
			index={index}
			lastSectionIndex={sections.length-1}
			answers={listeningAnswers}
			setAnswers={addAnswers}
		/>
	))


	return(
		<>
			<h1>{sectionName === 'listening' ? 'Listening' : 'Reading'}  section</h1>
			
			{/*Load the data of the currently active section*/}
			{
				sections.length !== 0  ? innerSections[activeSectionIndex] : ''
			}
		</>
	)
}

export default RLSection

const InnerSection = ({data, goNext, goPrev, index, lastSectionIndex, answers, setAnswers}) => {
	// components for all the groups
	const groupsComponents = data.groups.map((group, index) => (
		<div 
			key={index}
		>
			<h4>Group {index}</h4>
			<Groups 
				groupData={group}
				answers={answers}
				setAnswers={setAnswers}
			/>
		</div>
	))

	return(
		<>
			<h6>Section number : {index + 1} </h6>
			<h4>{data.audio}</h4>

			{/*Show the groups*/}
			{groupsComponents}

			{/*button to manuever between sections*/}
			<div>
				{index === 0 ? '' : <button onClick={() => goPrev(index)}>Go back</button>}
				{index === lastSectionIndex ? '' : <button onClick={() => goNext(index)}>Next</button>}
			</div>
		</>
	)
}
// create inner sections for listening

// Groups for to display the data
const Groups = ({groupData, answers, setAnswers}) => {

	const groupPrompts = groupData.groupPrompt.map((data, index) => (
		<li key={index}>{data}</li>
	))

	const groupOptions = groupData.groupOptions.map((data, index) => (
		<li key={index}>{data}</li>
	))

	const questions = groupData.questions.map((question, index) => (
		<div key={index}>
			<Questions 
				question={question}
				answers={answers}
				setAnswers={setAnswers}
			/>
		</div>
	))
	return(
		<>
			
			<ul>{groupPrompts}</ul>
			<ol>{groupOptions}</ol>
			{questions}
		</>
	)
}

// Set the questions for the components 
const Questions = ({question, answers, setAnswers}) => {
	const answerIndex = question.questionNumber - 1
	const [value, setValue] = useState(answers[answerIndex].answer)

	const onValuChange = e => {
		setValue(e.target.value)

		let newAnswers = answers 
		newAnswers[answerIndex].answer = e.target.value
		setAnswers(newAnswers)
	}
	
	const prompts = question.prompt.map((data, index) => (
		<li key={index}>{data}</li>
	))

	const options = question.options.map((data, index) => (
		<li key={index}>{data}</li>
	))

	return(
		<>
			<ul>{prompts}</ul>
			<ol>{options}</ol>
			<input type="text" value={value} onChange={onValuChange} />
		</>
	)
}
