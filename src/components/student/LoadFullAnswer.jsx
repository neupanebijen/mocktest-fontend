import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'

import QuestionAnswerSection from './components/QuestionAnswerSection.jsx'

const LoadFullAnswer = () => {
	const location = useLocation()

	const [questions, setQuestions] = useState()
	const [answers, setAnswers] = useState()

	useEffect(() => {
		setQuestions(location.state.data.test)
		setAnswers(location.state.data)
	}, [])

	// Set loading till the data has been set
	if(questions === undefined) {
		return(<h1>Loading...</h1>)
	}

	return(
		<>
			<h2>Your tests</h2>
				
			{/*Load the sections*/}
			{/*{sections}*/}
		</>
	)
}

export default LoadFullAnswer

// Map each question to and answer
// Map each section
