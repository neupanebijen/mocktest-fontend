const QuestionAnswerSection = ({questionSection, answerSection}) => {

	// check if both are of the same section
	if(questionSection.sectionName !== answerSection.sectionName) {
		console.error('Something went wrong in question answer section. Sections order in the collection is wrong')
	}

	return(
		<>
			<h1>{questionSection.sectionName}</h1>
			<h4>Time take: {answerSection.timeTaken}</h4>

		{/*Load the questions with answers*/}
			{
				questionSection.questions.map((question, index) => {
					return(
						<div key={question._id}>
							<h4>{index}. {question.prompt}</h4>
							<ol>{question.options.map((option,index) => <li key={index}>{option}</li>)}</ol>
							<p>Correct Answer: {question.correctAnswer}</p>
							<p>Your Answer : {answerSection.answers[index].answer}</p>
							<p>Is correct: {answerSection.answers[index].isCorrect.toString()}</p>
						</div>
					)
				})
			}
		</>
	)
}

export default QuestionAnswerSection