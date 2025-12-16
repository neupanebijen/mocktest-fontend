const Question = ({question, questionIndex, addPrompt, addCorrectAnswer, addOptions, editOption}) => {
	const onPromptChange = e => {
		addPrompt(questionIndex, e.target.value)
	}

	const onCorrectAnswerChange = e => {
		addCorrectAnswer(questionIndex, e.target.value)
	}

	const addNewOption = e => {
		const newOption = ''
		addOptions(questionIndex, newOption)
	}

	const onOptionChange = (e, index) => {
		let newOptions = question.options
		newOptions[index] = e.target.value
		editOption(questionIndex, newOptions)
	}

	const removeOption = (index) => {
		let newOptions = question.options
		newOptions.splice(index, 1) 
		editOption(questionIndex, newOptions)
	}

	return(
		<div>
			{questionIndex + 1}
			<label>
				Prompt:	
				<input type="text" value={question.prompt} onChange={onPromptChange} name="prompt" />
			</label>
			<label>
				CorrectAnswer: 
				<input type="text" value={question.correctAnswer} onChange={onCorrectAnswerChange} name="correctAnswer" />
			</label>

			<div>
				Options: 
				{/*Add options*/}
				<button onClick={addNewOption}>Add Option</button>
				{
					//State form parent component
					question.options.map((option,index) => {
						return(
							<div key={index}>
								{index+1}. 
								<input 
									type="text" 
									value={option} 
									onChange={e => onOptionChange(e,index)}
								/>
								<button onClick={() => removeOption(index)}>Remove Option</button>
							</div>
						)
					})
				}
			</div>
		</div>
	)
}

export default Question

// make a group model