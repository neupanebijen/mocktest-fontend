const calculateTotalMarks = answer => {
	let marks = 0
	answer.sections.forEach(section => marks = marks + section.marks)
	return marks
}

export default calculateTotalMarks