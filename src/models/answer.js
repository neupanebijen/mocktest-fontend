export const getAnswerModel = length => {
	let answers = []
	for(let i = 1; i <= length; i++) {
		answers = [
			...answers, 
			{
				questionNumber: i, 
				answer: '', 
				isCorrect: false,
			}
		]
	}

	const answerTemplate = {
		answers,
		marks: '', 
		timeTaken: [''],
		sectionName:''
	}

	return answerTemplate
}

export const writingAnswerModel = () => ({
		task1: {
			answer: '', 
			marks: 0, 
		},
		task2:{
			answer: '', 
			marks: 0, 
		},
		totalMarks: 0, 
		timeTaken: []
})

export const speakingModel = () => ({
	answers: [],
	totalMarks: 0, 
	timeTaken: []
})

export const speakingAnswerModel = () => ({
	sectionName: '', 
	audio: '', 
	marks: 0
})

export const listeningModel = () => ({
	answers: [],
	totalMarks: 0, 
	timeTaken: []
})

export const listeningAnswerModel = () => ({
	questionNumber: 0, 
	answer:'', 
	isCorrect: false
})