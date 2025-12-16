import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'

import StartQuiz from './StartQuiz.jsx'
import ConfirmMessage from './components/ConfirmMessage.jsx'

import {getQuiz} from '../../api/quiz.js'

const QuizControl = ({userData}) => {
	const [quizData, setQuizData] = useState()
	const [loadQuiz, setLoadQuiz] = useState(false)
	
	const location = useLocation()

	// Load the data for the quiz
	useEffect(() => {
		if(location.state.data === undefined) return; 

		const fetchData = async() => {
			const result = await getQuiz(location.state.data._id)

			setQuizData(result)
		}

		fetchData()
	},[])

	// Handle the start and the end of the quiz
	const startQuiz = () => {
		setLoadQuiz(true)
	}

	const endQuiz = () => {
		setLoadQuiz(false)
	}

	// Return Logic
	// Load the section once loadQuiz set to true

	return(
		<>
			{!loadQuiz ?
				<ConfirmMessage startQuiz={startQuiz} /> :
				<StartQuiz quizData={quizData} endQuiz={endQuiz} userData={userData}/>
			} 
		</>
	)
}

export default QuizControl

