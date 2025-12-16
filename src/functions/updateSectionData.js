import {
	addListening, 
	addReading,
	addWriting,
	addSpeaking
} from '../api/quiz.js'

const updateSectionData = async (testId, data, sectionName) => {
	let result
	switch(sectionName){
		case 'listening': 
			result = await addListening(testId, data)
			break 
		case 'reading': 
			result = await addReading(testId, data)
			break
		case 'writing': 
			result = await addWriting(testId, data)
			break 
		case 'speaking': 
			result = await addSpeaking(testId, data)
			break	
		default: 
			result = "Wrong section name passes"
	}

	return result
}

export default updateSectionData