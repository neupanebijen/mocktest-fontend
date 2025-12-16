import {useState, useEffect, useMemo} from 'react'

import {getQuizzes} from '../../api/quiz.js'

import {useNavigate} from 'react-router-dom'

const LoadAllQuiz = ({userData}) => {
	// Data of all the quizzes loaded
	const [quizData, setQuizData] = useState([])
	const navigate = useNavigate()

	useEffect(() => {
		const fetchData = async () => {
			try{
				const result = await getQuizzes()
				setQuizData(result)	
			} catch(e) {
				console.log(e)
			}
		}

		fetchData()
	},[])

	const quizSnippetClicked = (data) => {
		navigate('../quizControl', {state:{data: data}})
	}
	// Display all the loaded quizzes
	const quizSnippet = useMemo(() => quizData.map((data, index) => {
		return(
			<div key={data._id}>
				<h3>Quiz Name: {data.testName}</h3>
				<button onClick={() => quizSnippetClicked(data)}>Start this quiz</button>
			</div>
		)
	}), [quizData])

	return(
		<>
			<h2>Quiz Loaded</h2>

			{/*Add quizSnippet here*/}
			{quizSnippet}
		</>
	)
}

export default LoadAllQuiz

// Add links to send the id as link param to load the entirety of the test 
// Once student has taken the quiz, add more datas to the snippets