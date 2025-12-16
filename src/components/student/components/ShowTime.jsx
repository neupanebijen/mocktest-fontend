const ShowTime = ({timeObj}) => {
	return (
		<>
			<h3>
				Time Remaining: {timeObj.hours}hr : {timeObj.minutes}min : {timeObj.seconds}sec
			</h3>
		</>
	)
}

export default ShowTime