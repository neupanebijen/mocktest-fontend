import {useState, useEffect} from 'react'

import {writingModel} from '../../../models/test.js'
import updateSectionData from '../../../functions/updateSectionData.js'

const WritingSection = ({testData, parentComponent, goBackFn}) => {
	const [writingData, setWritingData] = useState(writingModel())
	const [isDataSaved, setIsDataSaved] = useState(true)

	// Set the initial data if loaded
	useEffect(() => {
		if(parentComponent !=='LoadAllQuiz') return; 
		let newWritingData = testData.writing
		setWritingData({...newWritingData})
	}, [])

	// Functions to edit the inputs
	const editSectionTime = e => {
		let newWritingData = writingData
		newWritingData.sectionTime = e.target.value
		setWritingData({...newWritingData})
		setIsDataSaved(false)
	}

	const editPrompt = (e, task) => {
		let newWritingData = writingData
		newWritingData[`${task}`].prompt = e.target.value
		setWritingData({...newWritingData})
		setIsDataSaved(false)
	}

	// Save the writing data to the backedn. Add validation.
	const submitData = async () => {
		const result = await updateSectionData(testData._id, writingData, 'writing')

		if(result.success === true || isDataSaved === true) {
			alert('Data Saved')
			setIsDataSaved(true)
		} else{
			alert('Something went wrong while saving the data')
		}
	}

	console.log(writingData)
	return (
		<>
			<button onClick={() => goBackFn(isDataSaved)}>Back To Sections</button>
			<h1>Writing Section</h1>
			<p>Section Time <input type="text" value={writingData.sectionTime} onChange={e => editSectionTime(e)} /></p>
			<p>Prompt 1: <input type="text" value={writingData.task1.prompt} onChange={e => editPrompt(e, 'task1')} /></p>
			<div>
				Add Graph
				<div><input type="file" multiple/></div>
			</div>
			<p>Prompt 2: <input type="text" value={writingData.task2.prompt} onChange={e => editPrompt(e, 'task2')} /></p>
			<button onClick={submitData}>Save</button>
		</>
	)
}

export default WritingSection

// add ways to save these multiple images