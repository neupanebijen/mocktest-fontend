import {useMemo} from 'react'
import {useNavigate} from 'react-router-dom'

// import calcuateToatlMarks from '../../functions/calculateTotalMarks.js'

const LoadAllAnswers = ({userData}) => {
	const navigate = useNavigate()

	// loading full answer from answer snippet
	const loadFullAnswer = answer => {
		// Switch to full component
		navigate('../loadFullAnswer', {state: {data: answer}})
	}

	// Create components from all the answers
	const answerSnippets = 	useMemo(() => userData.answers.map(answer => (
		<div key={answer._id}>
			<h3>{answer.test.testName}</h3>
			<p>Date taken: {answer.createdAt} </p>
			{/*<p>Marks: {calcuateToatlMarks(answer)}</p>*/}
			<button onClick={() => loadFullAnswer(answer)}>Load Full Answer</button>
			<h3>-----------------</h3>
		</div>
	) ), [])

	if(userData.answers.length === 0 ){
		return(<h1> You've yet to take a single test </h1>)
	}

	return(
		<>
			<h1>This is load all answers</h1>

		{/*Load answer snippets*/}
			{answerSnippets}
		</>
	)
}

export default LoadAllAnswers