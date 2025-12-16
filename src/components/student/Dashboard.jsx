import {Routes, Route, Link} from 'react-router-dom' 

import QuizControl from './QuizControl.jsx'
import LoadAllQuiz from './LoadAllQuiz.jsx'
import LoadAllAnswers from './LoadAllAnswers.jsx'
import LoadFullAnswer from './LoadFullAnswer.jsx'

const Dashboard = ({userData}) => {
	return(
		<>
			<h1>Welcome to the dashboard.</h1>
			<Routes>
				<Route path='loadAllQuiz' element={<LoadAllQuiz userData={userData}/>} />
				<Route path='quizControl' element={<QuizControl userData={userData}/>} />
				<Route path='loadAllAnswers' element={<LoadAllAnswers userData={userData}/>} />
				<Route path='loadFullAnswer' element={<LoadFullAnswer userData={userData}/>} />
			</Routes>
			<div><Link to='loadAllQuiz'>Quizzes</Link></div>			
			<div><Link to='loadAllAnswers'>Answers</Link></div>			
		</>
	)
}

export default Dashboard

// add answers data