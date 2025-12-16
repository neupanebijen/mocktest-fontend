Quiz Section component 
 -Timer
 -Question/ Answer component

start quiz: 
	-load sections
	-load first section
	-start timer 
	-take questions and answer. 
	-load question component for each question. 
	-end timer 
	-end the section
	-store the answers

create quiz: 
	-load data
	-load creators platform 
	-save/edit data

Quiz section initiaion : 
	load the all the data required for the quiz. 
	start the timer. 
	render UI. 
	Voluntiary stop the section

Full program flow : 
	start section
	load data
		create prompt 
		create question/answer component for every section in the data
			question component: 
				prompt
				options 
				answer
				correctAnswer  
	start timer function 
	show timer
	setTimeout  

	Variables:
		questions([]),
		
		totalTime($), 
		showTime($),
		isComplete(!),

		answers([]) - create a template early on. Array of Answers.  

Question Component: 
	Props: 
		prompt, 
		options,
		index, 
		setAnswer, 

	Varaiables: 
		selectedAnswer, 

	Method: 
		Radio

questions: [{
	questionNumber: Integer
	prompt: String
	options: [String]
	type: String
	correctAnswer: String  //for MMCQ, use a chained string and use string manipulation. 
}]

answer: [{
	questionNumber: Integer, 
	answer: String
	isCorrect: Boolean 
}]

markAnswers: 
	Params: 
		Answers, 
		Questions

	Method: 
		questions.forEach(index) 
			-match questions[index].correctAnswer === answers[index].answer
			-set answer[index.isCorrect] 

	Return: 
		Answer array with all isCorrect set		

Timer function: 
	Timer variable - for how long should the section be displayed. 
	Timer counter - calculate depeting time. 
	Once the timer reaches zero, end the timer.
	Use setTimeout and show section function. After the setTimeout, set display section to false. 

decreaseTime: 

endSection: 
	setIsComplete(true)
	markAnswers() 
	updateSection(answers, showTime) 
	callUpdateAnswersAPI
	showResults

Cancel the execution of setTimeout function if the user decides to end section (if(isComplete)  return; endSection()).
Show warnings for the questions remaining(if the user tries to press submit).