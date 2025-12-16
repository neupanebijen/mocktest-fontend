import {
	addListening,
	addReading,
	addWriting,
	addSpeaking
} from '../api/answer.js'


export const listeningEnd = async (answerId, listening) => {
	const result =  await addListening(answerId, listening)

	return result
}

export const readingEnd = async (answerId, reading) => {
	const result =  await addReading(answerId, reading)

	return result
}

export const writingEnd = async (answerId, writing) => {
	const result =  await addWriting(answerId, writing)

	return result
}

export const speakingEnd = async (answerId, speaking) => {
	const result =  await addSpeaking(answerId, speaking)

	return result
}



