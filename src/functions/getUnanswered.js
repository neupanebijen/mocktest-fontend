const getUnanswered = answers => {
	const unanswered = []
	answers.forEach((answer,index) => {
		if(answer.answer === '') {
			unanswered.push(answer)
		}
	})

	return unanswered 
}

export default getUnanswered