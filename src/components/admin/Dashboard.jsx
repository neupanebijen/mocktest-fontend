import {Routes, Route, Link} from 'react-router-dom' 

import CreateQuiz from './CreateQuiz.jsx'
import LoadAllQuiz from './LoadAllQuiz.jsx'

const Dashboard = ({userData}) => {	
	return(
		<>
			<h1>Welcome to the dashboard.</h1>
			<Routes>
				<Route path='loadAllQuiz' element={<LoadAllQuiz />} />
				<Route path='createQuiz' element={<CreateQuiz />} />
			</Routes>
			<div><Link to="loadAllQuiz">Load All quiz</Link></div>			
			<div><Link to="createQuiz">Create Quiz</Link></div>			
		</>
	)
}

export default Dashboard

// Create individual Section components. (Can be same for reading and listening, need to set models)
// Send the data back in appropriate manner. 
// load the answers data
// update the answers 
// send the answers data back
// update the getAnswer display accordingly 

// set update marks - backend
// mission accomplished


// create new test - load all the sections of the test - edit each individual section - add required boxes for the section. 
// lets get started with writing - speaking - reading/listening. 
// also while creating components keep in mind the data they have to store and how they're going to send that data back to the backend