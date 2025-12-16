export const writingModel = () => {
	return {
		sectionTime: '', 
		task1: {
			prompt: '', 
			graph: [{
				image: 'Image'
			}]
		},
		task2: {
			prompt: ''
		}
	}
}

export const listeningModel = () => {
	return {
		sectionTime : '', 
		sections: []
	}
}

export const listeningSectionModel = () => {
 return	{
			sectionName: '', 
			audio: '',  
			prompt: '',
			groups: [] ,
	}
}

export const readingModel = () => {
	return {
		sectionTime : '', 
		sections: []
	}
}

export const readingSectionModel = () => {
 return	{
			sectionName: '', 
			passage: '',  
			prompt: '',
			groups: [] ,
	}
}

export const speakingModel = () => {
	return {
		sections: []
	}
}

export const speakingSectionModel = () => {
	return {
		sectionName: '', 
		time: '', 
		questions: []
	}
}

export const speakingQuestionsModel = () => {
	return {
		prompt: '', 
		options: []
	}
}

export const groupsModel = () => {
  return {
    groupType: "",
    groupPrompt: [],
    groupOptions: [],
    questions: []
  };
};

export const questionsModel = () => {
  return {
  	questionNumber: 0, 
    prompt: [],
    options: [],
    correctAnswer: ""
  };
};