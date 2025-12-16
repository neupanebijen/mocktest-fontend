import {listeningAnswerModel} from '../models/answer.js'

const createAnswers = (sectionData) => {
	let answers = []
	let qnNumber = 1
	sectionData.sections.forEach((section,sectionIndex) => {
		section.groups.forEach((group, groupIndex) => {
			group.questions.forEach((question, questionIndex) => {
				let answer = listeningAnswerModel()
				answer.questionNumber = qnNumber
				answers = [...answers, answer]
				qnNumber++
			})
		})
	})
	return answers
}

export default createAnswers