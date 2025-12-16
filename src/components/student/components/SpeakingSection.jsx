import {useState, useEffect, useMemo} from 'react'

import {speakingModel, speakingAnswerModel} from '../../../models/answer.js'

const SpeakingSection = ({sectionData, answers, setAnswers}) => {
	const sections = sectionData.sections
	const [activeSectionIndex, setActiveSectionIndex] = useState(0)

	const createSpeakingAnswers = () => {
		let answers = []
		sections.forEach((data, index) => {
			answers[index] = speakingAnswerModel()
		})
		return answers
	}

	//To take care of answers
	const [speaking, setSpeaking] = useState(speakingModel())
	const [speakingAnswers, setSpeakingAnswers] = useState([...createSpeakingAnswers()])

	// Change inner sections
	const goNext = index => {
		setActiveSectionIndex(index + 1)
	}

	const goPrev = index => {
		setActiveSectionIndex(index - 1)
	}

	const addAnswers = (answers) => {
		let newSpeaking = speaking
		newSpeaking.answers = answers 
		setSpeaking({...newSpeaking})
		setAnswers(newSpeaking)
		setSpeakingAnswers([...newSpeaking.answers])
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
			answers={speakingAnswers}
			setAnswers={addAnswers}
		/>
	))


	return(
		<>
			<h1>Speaking section</h1>
			
			{/*Load the data of the currently active section*/}
			{
				sections.length !== 0  ? innerSections[activeSectionIndex] : ''
			}
		</>
	)
}

export default SpeakingSection

const InnerSection = ({data, index, sectionNumber, goNext, goPrev, lastSectionIndex, answers, setAnswers}) => {
	const [audio, setAudio] = useState(answers[index].audio)
	// Set the section name in answers
	useEffect(() => {
		let newAnswers = answers
		newAnswers[index].sectionName = data.sectionName
		setAnswers(newAnswers)
	},[]) 

	// components for all the groups
	const questionsComponents = data.questions.map((question, index) => (
		<div 
		>
			<Questions 
				question={question}
				answers={answers}
				setAnswers={setAnswers}
			/>
		</div>
	))

	const addAudio = (e) => {
		setAudio(e.target.value)

		let newAnswers = answers
		newAnswers[index].audio = e.target.value
		setAnswers(newAnswers)	
	}

	return(
		<>
			<h6>Section number : {index + 1} </h6>
			{/*Show the groups*/}
			{questionsComponents}
			{/*Audio answer*/}
			<input type="text" value={audio} onChange={addAudio}/>
			{/*button to manuever between sections*/}
			<div>
				{index === 0 ? '' : <button onClick={() => goPrev(index)}>Go back</button>}
				{index === lastSectionIndex ? '' : <button onClick={() => goNext(index)}>Next</button>}
			</div>
		</>
	)
}

// Set the questions for the components 
const Questions = ({question, answers, setAnswers}) => {	
	const options = question.options.map((data, index) => (
		<li key={index}>{data}</li>
	))

	return(
		<>
			<ul>{question.prompt}</ul>
			<ol>{options}</ol>
		</>
	)
}

