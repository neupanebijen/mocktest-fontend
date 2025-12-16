import {useState, useEffect, useMemo} from 'react'
import generateTime from '../functions/generateTime.js'

// Assuming time is in seconds right now
const useTimer = (time, endFunction) => {
	// Use time conversion function if needed
	if(typeof(time) && false ) { // remove the false part
		console.log('Date arrived') 
		// Convert to time in seconds
	}
	
	const timeObj = useMemo(() => generateTime(time), [time])

	const [hours, setHours] = useState(timeObj.hours)
	const [minutes, setMinutes] = useState(timeObj.minutes)
	const [seconds, setSeconds] = useState(timeObj.seconds)

	useEffect(() => {
		const interval = setInterval(() => {
			// Stop running the progrm once the timer is 0
			if(hours === 0 && minutes === 0 && seconds === 0) {
				clearInterval(interval)
				// End time once it reaches 0
				endFunction()
			}

			if(seconds !== 0) {
				setSeconds(seconds-1)
			} 
			else if(minutes !== 0) {
				setMinutes(minutes-1)
				setSeconds(59) //set the seconds back to 60 once a minute is complete
			} 
			else if(hours !== 0) {
				setHours(hours-1)
				setMinutes(59)
				setSeconds(59)
			}
		}, 1000)

		return () => clearInterval(interval)
	},[hours, minutes, seconds, endFunction])

	return {
		hours,
		minutes,
		seconds
	}
}

export default useTimer