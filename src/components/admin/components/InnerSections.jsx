import {useState, useEffect, useMemo} from 'react'
import {Prompt} from 'react-router-dom'

import Groups from './Groups.jsx'

import {listeningSectionModel, readingSectionModel} from '../../../models/test.js'

const InnerSections = ({mainSectionData, mainSectionName, submitData}) => {
	const [sections, setSections] = useState([])

	
	// To reset the data once parent state has been updated
	useEffect(() => setSections(mainSectionData.sections),[mainSectionData])

	const addSection = () => {
		let newSections = sections
		if(mainSectionName === 'reading'){
			newSections = [...newSections, readingSectionModel()]
		} else{
			newSections = [...newSections, listeningSectionModel()]
		}
		setSections([...newSections])
	}

	const saveData = async (section , index) => {
		let newSections = sections
		newSections[index] = section
		setSections([...newSections])
		submitData(newSections)
	}

	const removeSection = (sectionNumber) => {
		let newSections = sections.filter((data, index) => index !== sectionNumber) 
		setSections([...newSections])
	}

	// Component for every section
	const sectionComponent = useMemo(() => sections.map((data,index) => 
			<div key={`${index}${data.sectionName}`}>
				<Section 
					sectionData={data} 
					sectionNumber={index}
					mainSectionName={mainSectionName}
					saveData={saveData}
					removeSection={removeSection}
				/>
			</div>
		),[sections])

	return(
		<>
			<h4>Welcome to section : {mainSectionName}</h4> 
			
			{/*Load all the sections*/}
			{sectionComponent}

			{/*Button to add another section*/}
			<div>
				<button onClick={addSection}>Add a section</button>
			</div>
		</>
	)
}

const Section = ({sectionData, sectionNumber, mainSectionName, saveData, removeSection}) => {
	const [sectionName, setSectionName] = useState('')
	const [time, setTime] = useState('')
	const [groups, setGroups] = useState([])

	// Passage in reading, audio in listening
	const [mainInfo, setMainInfo] = useState('')

	// To warn user if they try to exit without saving
	const [dataSaved, setDataSaved] = useState(true)

	// Set initial values on loading the section
	useEffect(() => {
		setSectionName(sectionData.sectionName)
		setGroups(sectionData.groups)
		setMainInfo(() => mainSectionName ==='reading' ? sectionData.passage : sectionData.audio)
	}, [])

	const addSectionName = e => {
		setSectionName(e.target.value)
		setDataSaved(false)	
	}

	const addTime = e => {
		setTime(e.target.value)
		setDataSaved(false)	
	}

	// Save the data
	const saveSection = () => {
		const newSection = sectionData
		newSection.sectionName = sectionName
		newSection.time = time
		newSection.groups = groups
		if(mainSectionName === 'reading'){
			newSection.passage = mainInfo
		} else {
			newSection.audio = mainInfo
		}
		console.log('Logging new sections on saveSection', newSection)
		saveData(newSection, sectionNumber)	
		setDataSaved(true)	
	}

	const changeSection = groups => {
		setGroups([...groups])
	}

	// Remove the section
	const deleteSection = () => {
		removeSection(sectionNumber)	
	}

	const addPassage = e => {
		setMainInfo(e.target.value)
		setDataSaved(false)
	}

	const addAudio = e => {
		console.log(e)
	}

	return(
		<>

			{/*Section Data Insertion*/}
			<label> 
				Section Name :  
				<input type="text" value={sectionName} onChange={addSectionName} name={`${sectionName}`} />
			</label>
			<label> 
				{
					mainSectionName === 'reading' ? 
						<>
							Passage : 
							<input type="text" value={mainInfo} onChange={addPassage} name='mainInfo' />
						</> 
						: 
						<>
							Audio : 
							<input type="file" value={mainInfo} onChange={addAudio} />
						</>
				}  
				
			</label>
			<Groups groupsData={sectionData.groups} changeSection={changeSection} />

			<button onClick={saveSection}>Save Section</button>
			<button onClick={deleteSection}>Remove Section</button>
			
			{/*Show prompt if data not saved*/}
			<Prompt
				when={!dataSaved}
				message={"You have unsaved Changes, Are you sure you want to leave"}
			/>
		</>
	)
}


export default InnerSections

