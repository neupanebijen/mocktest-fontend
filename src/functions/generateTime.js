const generateTime = timeInSeconds => {
	let timeRemaining = timeInSeconds

	const hours = Math.floor(timeRemaining / (60 * 60))
	timeRemaining = timeRemaining - (hours * (60 * 60))
	const minutes = Math.floor(timeRemaining / 60)
	timeRemaining = timeRemaining - (minutes * 60)
	const seconds = timeRemaining  
	
	return {
		hours,
		minutes, 
		seconds 
	}
}

export default generateTime