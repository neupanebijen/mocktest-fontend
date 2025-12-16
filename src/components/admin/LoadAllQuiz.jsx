import {useState, useEffect, useMemo} from 'react'

import MainSections from './components/MainSections.jsx'

import {getQuizzes, removeQuiz} from '../../api/quiz.js'
import Groups from './components/Groups'

const LoadAllQuiz = () => {
	// Data of all the quizzes loaded
	const [quizData, setQuizData] = useState([])

	// Section data holds the entire data for an individual quiz
	const [sectionsData, setSectionsData] = useState([])
	const [loadSections, setLoadSections] = useState(false)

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

	const openSections = (data) => {
		setSectionsData(data)
		setLoadSections(true)
	}	

	const deleteQuiz = (index) => {
		const newQuizData = quizData
			.filter((data, quizNo) => index !== quizNo)
		
		removeQuiz(quizData[index]._id)		
		setQuizData([...newQuizData])
	}

	// Display all the loaded quizzes
	const quizSnippet = useMemo(() => quizData.map((data, index) => {
		return(
			<div key={data._id}>
				<h3>Quiz Name: {data.testName}</h3>
				<button onClick={() => openSections(data)}>Open Snippet</button>
				<button onClick={() => deleteQuiz(index)}>Remove Quiz</button>
			</div>
		)
	}), [quizData])

	// Return back to all of the quizzes
	const backFromSection = () => {
		setLoadSections(false)
	}

	// Update Sections data when changed in Sections
	const updateSectionsData = data => {
		quizData.forEach((quiz, index) => {
			if(data._id !== quiz._id) return; 

			let newQuizData = quizData
			newQuizData[index] = data
			setQuizData([...newQuizData])
		})
	}

	return(
		<>
			{!loadSections ?
				<>
					<h2>Quiz Loaded</h2>

					{/*Add quizSnippet here*/}
					{quizSnippet}
				</> : 
				<>	
				{/*Find an alternative for these methods*/}
					<button onClick={() => backFromSection()}>To LoadAllQuiz</button>
					<MainSections 
						sectionsData={sectionsData} 
						updateSectionsData={updateSectionsData}
						parentComponent='LoadAllQuiz'
					/> 
				</>
			}
		</>
	)
}

export default LoadAllQuiz 