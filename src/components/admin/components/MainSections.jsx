import {useState, useEffect} from 'react'
import {getQuiz} from '../../../api/quiz.js'

import InnerSections from './InnerSections.jsx'
import Listening from './Listening.jsx'
import Reading from './Reading.jsx'
import Writing from './Writing.jsx'
import Speaking from './Speaking.jsx'

const MainSections = ({sectionsData, updateSectionsData, parentComponent}) => {
	// Section data is the test data here
	const [testData, setTestData] = useState()
	const [loadData, setLoadData] = useState(false)
	const [displaySection, setDisplaySection] = useState('')

	const SECTIONS = {
		listening: 'listening',
		reading: 'reading',
		writing : 'writing',
		speaking: 'speaking'
	}

	// Load the test data if from loadAllQuiz
	useEffect(() => {
		if(parentComponent !== 'LoadAllQuiz') {
			setLoadData(true)
		}
		const fetchData = async () => {
			const result = await getQuiz(sectionsData._id)

			setTestData(result)
			setLoadData(true)
		}

		fetchData()
	},[])

	const goBackFn = (isDataSaved) => {
		if(!isDataSaved) {
			let confirmValue = window.confirm('Data has not been saved. Do you want to continue before saving')
			if(!confirmValue) return;
		} 
		setDisplaySection('')
	}
	// Display logic
	if(!loadData){
		return(<h1>Data Loading...</h1>)
	}

	if(displaySection === SECTIONS.listening) {
		return	(
			<div>
				<Listening 
					testData={testData} 
					parentComponent={parentComponent} 
					goBackFn={goBackFn}
				/> 
			</div>
		)
	}

	if(displaySection === SECTIONS.reading) {
		return	(
			<div>
				<Reading 
					testData={testData} 
					parentComponent={parentComponent} 
					goBackFn={goBackFn}
				/> 
			</div>
		)
	}

	if(displaySection === SECTIONS.writing) {
		return	(
			<div>
				<Writing 
					testData={testData} 
					parentComponent={parentComponent}
					goBackFn={goBackFn}
				/>
			</div>
		)
	}

	if(displaySection === SECTIONS.speaking) {
		return	(
			<div>
				<Speaking 
					testData={testData} 
					parentComponent={parentComponent} 
					goBackFn={goBackFn}
				/> 
			</div>
		)
	}


	return(
		<>
			<h2>Listening</h2>
			<button onClick={() => setDisplaySection(SECTIONS.listening)}>Edit Listening</button>

			<h2>Reading</h2>
			<button onClick={() => setDisplaySection(SECTIONS.reading)}>Edit Reading</button>
			
			<h2>Writing</h2>
			<button onClick={() => setDisplaySection(SECTIONS.writing)}>Edit Writing</button>

			<h2>Speaking</h2>
			<button onClick={() => setDisplaySection(SECTIONS.speaking)}>Edit Speaking</button>
		</>
	)
}

export default MainSections