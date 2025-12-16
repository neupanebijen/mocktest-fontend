import {useState, useEffect, useMemo, useRef} from 'react'
import {Prompt} from 'react-router-dom'

import updateSectionData from '../../../functions/updateSectionData.js'
import {listeningSectionModel, listeningModel} from '../../../models/test.js'
import InnerSections from './InnerSections.jsx'

const Listening = ({testData, parentComponent, goBackFn}) => {
	const [listeningData, setListeningData] = useState(listeningModel()) 
	const [isDataSaved, setIsDataSaved] = useState(true)
	const sectionTime = useRef()

	useEffect(() => {
		if(parentComponent !=='LoadAllQuiz') return;
		if(testData.listening.sections.length === 0) return ; 
		let newListeningData = testData.listening
		setListeningData({...newListeningData})
		sectionTime.current = newListeningData.sectionTime
	}, [])


	const submitData = async (newSections = [])  => {
		let newListeningData = listeningData
		newListeningData.sectionTime = sectionTime.current
		newListeningData.sections = newSections
		setListeningData(newListeningData)

		const result = await updateSectionData(testData._id, newListeningData, 'listening')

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
			<InnerSections mainSectionData={listeningData} mainSectionName='listening' submitData={submitData}/>
		</>
	)
}

export default Listening

// customize save listening