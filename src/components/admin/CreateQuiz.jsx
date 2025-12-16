import {useState} from 'react' 

import MainSections from './components/MainSections.jsx' 

import {createQuiz} from '../../api/quiz.js'

const CreateQuiz = () => {
	// Quiz data
	const [quizName, setQuizName] = useState('')
	const [sectionsData, setSectionsData] = useState([])
	const [loadSections, setLoadSections] = useState(false)

	const onNameChange = e => {
		setQuizName(e.target.value)
	}

	// Save the quiz
	const saveQuiz = async () => {
		try{
			const result = await createQuiz(quizName)
			setSectionsData(result)
			setLoadSections(true)
		} catch(e) {
			console.log(e)
		}
	}

	return(
		<>
			{!loadSections ? 
				<>
					<label>
						Enter your quiz name: 
						<input type="text" value={quizName} onChange={onNameChange} />
					</label>
					<button onClick={saveQuiz}>Create Test</button>
				</> : 
				<MainSections sectionsData={sectionsData} /> 
			}
		</>
	)
}

export default CreateQuiz
// Quiz name
// Load Quiz
// Load Sections
// Edit Sections