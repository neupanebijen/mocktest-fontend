import {useState, useEffect, useMemo, useRef} from 'react'
import {Prompt} from 'react-router-dom'

import updateSectionData from '../../../functions/updateSectionData.js'
import {readingModel} from '../../../models/test.js'
import InnerSections from './InnerSections.jsx'

const Reading = ({testData, parentComponent, goBackFn}) => {
	const [readingData, setReadingData] = useState(readingModel()) 
	const [isDataSaved, setIsDataSaved] = useState(true)
	const sectionTime = useRef()

	useEffect(() => {
		if(parentComponent !=='LoadAllQuiz') return;
		if(testData.reading.sections.length === 0) return ; 
		let newReadingData = testData.reading
		setReadingData({...newReadingData})
		sectionTime.current = newReadingData.sectionTime
	}, [])


	const submitData = async (newSections = [])  => {
		let newReadingData = readingData
		newReadingData.sectionTime = sectionTime.current
		newReadingData.sections = newSections
		console.log('Logging new reading Data', newReadingData)
		setReadingData(newReadingData)

		const result = await updateSectionData(testData._id, newReadingData, 'reading')

		if(result.success === true || isDataSaved === true) {
			alert('Data Saved')
			setIsDataSaved(true)
		} else{
			alert('Something went wrong while saving the data')
		}
	}

	return(
		<>
			<button onClick={() => goBackFn(isDataSaved)}>Back To Sections</button>
			<label>Total Time : <input type='text' ref={sectionTime} value={sectionTime.current} placeholder='Total Time' onChange={e => sectionTime.current = e.target.value} /></label>
			<InnerSections mainSectionData={readingData} mainSectionName='reading' submitData={submitData}/>
		</>
	)
}

export default Reading