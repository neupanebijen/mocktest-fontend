const Question = ({question, questionNumber, setAnswer}) => {
	const {prompt, options} = question

	const handleChange = e => {
		setAnswer(questionNumber, e.target.value)
	}

	return (
	<>
		<h3>{prompt}</h3>
  	<form>
	  	{
	  		options.map((option, index) => {
	  			return(
	  				<div key={index} >
		  				<input name='option' type="radio" value={index + 1} id={`${questionNumber}${index}`} onChange={handleChange} />
		  				<label htmlFor={`${questionNumber}${index}`}>{option}</label> 
	  				</div>
	  			)
	  		}) 
	  	}
  	</form> 
	</>
	)
}

export default Question