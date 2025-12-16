import {useState, useEffect} from 'react'
import uniqid from 'uniqid'

import {groupsModel, questionsModel} from '../../../models/test.js'

const Groups = ({groupsData, changeSection}) => {
  const [groups, setGroups] = useState( []);
  const [keys, setKeys] = useState([])

  useEffect(() => setGroups(groupsData), [groupsData])

  const addGroup = () => {
    setGroups([...groups, groupsModel()]);
    setKeys([...keys, uniqid()])
  };
  
  const removeGroup = (index) => {
    setGroups((groups) => groups.filter((group, number) => index !== number));
    setKeys((keys) => keys.filter((key, number) => index !== number))
  };

  const changeGroups = (groups) => {
    let newGroups = groups;
    setGroups([...newGroups]);
    changeSection([...newGroups])
  };

  const groupsComponent = groups.map((group, index) => {
    return (
      <div key={keys[index]}>
        <Group
          groupData={groups[index]}
          groups={groups}
          groupNumber={index}
          changeGroups={changeGroups}
        />
        <button onClick={() => removeGroup(index)}>Remove Group</button>
      </div>
    );
  });

  return (
    <>
      {groupsComponent}
      <div>
        <button onClick={addGroup}>Add Group</button>
      </div>
    </>
  );
};

const Group = ({groupData, groups, groupNumber, changeGroups }) => {
  const [groupType, setGroupType] = useState("");
  const [groupPrompt, setGroupPrompt] = useState([]);
  const [groupOptions, setGroupOptions] = useState([]);

  useEffect(() => {
    setGroupType(groupData.groupType)
    setGroupPrompt(groupData.groupPrompt)
    setGroupOptions(groupData.groupOptions)
  },[groupData])


  // Functions to handle the changes in datas
  const groupTypeChange = e => {
    setGroupType(e.target.value)

    let newGroups = groups
    newGroups[groupNumber].groupType = e.target.value
    changeGroups(newGroups)
  }
  const promptChange = (e, index) => {
    let newGroupPrompt = groupPrompt;
    newGroupPrompt[index] = e.target.value;
    setGroupPrompt([...newGroupPrompt]);

    let newGroups = groups;
    newGroups[groupNumber].groupPrompt = newGroupPrompt;
    changeGroups(newGroups);
  };

  const addPrompt = () => {
    setGroupPrompt((groupPrompt) => [...groupPrompt, ""]);

    let newGroups = groups;
    newGroups[groupNumber].groupPrompt = [...groupPrompt, ""];
    changeGroups(newGroups);
  };

  const removePrompt = (index) => {
    let newGroupPrompt = groupPrompt.filter((data, number) => index !== number);
    setGroupPrompt(newGroupPrompt);

    let newGroups = groups;
    newGroups[groupNumber].groupPrompt = newGroupPrompt;
    changeGroups(newGroups);
  };

  const optionsChange = (e, index) => {
    let newGroupOptions = groupOptions;
    newGroupOptions[index] = e.target.value;
    setGroupOptions([...newGroupOptions]);

    let newGroups = groups;
    newGroups[groupNumber].groupOptions = newGroupOptions;
    changeGroups(newGroups);
  };

  const addOption = () => {
    setGroupOptions((options) => [...groupOptions, ""]);

    let newGroups = groups;
    newGroups[groupNumber].groupOptions = [...groupOptions, ""];
    changeGroups(newGroups);
  };

  const removeOption = (index) => {
    let newGroupOptions = groupOptions.filter(
      (data, number) => index !== number
    );
    setGroupOptions([...newGroupOptions]);

    let newGroups = groups;
    newGroups[groupNumber].groupOptions = newGroupOptions;
    changeGroups(newGroups);
  };

  // Components to display
  const promptComponents = groupPrompt.map((prompt, index) => (
    <div key={index}>
      <input
        type="text"
        value={prompt}
        onChange={(e) => promptChange(e, index)}
      />
      <button onClick={() => removePrompt(index)}>Remove</button>
    </div>
  ));

  const optionsComponents = groupOptions.map((option, index) => (
    <div key={index}>
      <input
        type="text"
        value={option}
        onChange={(e) => optionsChange(e, index)}
      />
      <button onClick={() => removeOption(index)}>Remove</button>
    </div>
  ));

  return (
    <>
      <label>
        Group Type:
        <input
          type="text"
          value={groupType}
          onChange={groupTypeChange}
        />
      </label>
      <div>
        {promptComponents}
        <button onClick={addPrompt}>Add a prompt </button>
      </div>
      <div>
        {optionsComponents}
        <button onClick={addOption}>Add a option </button>
      </div>
      <Questions
        questionData={groupData.questions}
        groups={groups}
        groupNumber={groupNumber}
        changeGroups={changeGroups}
      />
      <h2>--------------------</h2>
    </>
  );
};

const Questions = ({questionData, groups, groupNumber, changeGroups }) => {
  const [questions, setQuestions] = useState([]);
  const [keys, setKeys] = useState([])

  useEffect(() => {
    setQuestions(questionData)
  }, [questionData])

  const addQuestion = () => {
    setQuestions((question) => [...question, questionsModel()]);
    setKeys([...keys, uniqid()])

    let newGroups = groups;
    newGroups[groupNumber].questions = [...questions, questionsModel()];
    changeGroups(newGroups);
  };

  const removeQuestion = (index) => {
    let newQuestions = questions.filter((data, number) => number !== index);
    setQuestions([...newQuestions]);
    setKeys((keys) => keys.filter((key, number) => index !== number))

    let newGroups = groups;
    newGroups[groupNumber].questions = newQuestions;
    changeGroups(newGroups);
  };

  const changeQuestions = (questions) => {
    setQuestions(questions);

    let newGroups = groups;
    newGroups[groupNumber].questions = questions;
    changeGroups(newGroups);
  };

  const questionComponents = questions.map((question, index) => (
    <div key={keys[index]}>
      <h3>Question Number: {index + 1} </h3>
      <Question
        questions={questions}
        questionNumber={index}
        changeQuestions={changeQuestions}
      />
      <div>
        <button onClick={() => removeQuestion(index)}>Remove Question</button>
      </div>
    </div>
  ));

  return (
    <>
      <h4>Questions : </h4>
      <button onClick={addQuestion}>Add Question</button>
      {questionComponents}
    </>
  );
};

const Question = ({ questions, questionNumber, changeQuestions }) => {
  const [prompt, setPrompt] = useState(questions[questionNumber].prompt);
  const [options, setOptions] = useState(questions[questionNumber].options);
  const [correctAnswer, setCorrectAnswer] = useState(
    questions[questionNumber].correctAnswer
  );

  const addPrompt = () => {
    setPrompt([...prompt, ""]);

    let newQuestions = questions;
    newQuestions[questionNumber].prompt = [...prompt, ""];
    changeQuestions(newQuestions);
  };

  const removePrompt = (index) => {
    let newPrompt = prompt.filter((data, number) => index !== number);
    setPrompt(() => [...newPrompt]);

    let newQuestions = questions;
    newQuestions[questionNumber].prompt = newPrompt;
    changeQuestions(newQuestions);
  };

  const onPromptChange = (e, index) => {
    let newPrompt = prompt;
    newPrompt[index] = e.target.value;
    setPrompt([...newPrompt]);

    let newQuestions = questions;
    newQuestions[questionNumber].prompt = newPrompt;
    changeQuestions(newQuestions);
  };

  const addOption = () => {
    setOptions([...options, ""]);

    let newQuestions = questions;
    newQuestions[questionNumber].options = [...options, ""];
    changeQuestions(newQuestions);
  };

  const removeOptions = (index) => {
    let newOptions = options.filter((data, number) => index !== number);
    setOptions(() => [...newOptions]);

    let newQuestions = questions;
    newQuestions[questionNumber].options = newOptions;
    changeQuestions(newQuestions);
  };

  const onOptionsChange = (e, index) => {
    let newOptions = options;
    newOptions[index] = e.target.value;
    setOptions([...newOptions]);
  };

  const onCorrectAnswerChange = (e) => {
    setCorrectAnswer(e.target.value);

    let newQuestions = questions;
    newQuestions[questionNumber].correctAnswer = e.target.value;
    changeQuestions(newQuestions);
  };

  const promptComponents = prompt.map((data, index) => (
    <div key={index}>
      <input
        type="text"
        value={data}
        onChange={(e) => onPromptChange(e, index)}
      />
      <button onClick={() => removePrompt(index)}>Remove</button>
    </div>
  ));

  const optionComponents = options.map((data, index) => (
    <div key={index}>
      <input
        type="text"
        value={data}
        onChange={(e) => onOptionsChange(e, index)}
      />
      <button onClick={() => removeOptions(index)}>Remove</button>
    </div>
  ));

  return (
    <>
      <h4>Prompt: </h4>
      <button onClick={addPrompt}>Add Prompt</button>
      {promptComponents}
      <h4>Options: </h4>
      <button onClick={addOption}>Add Option</button>
      {optionComponents}
      <h4>Correct Answer: </h4>
      <input
        type="text"
        value={correctAnswer}
        onChange={onCorrectAnswerChange}
      />
    </>
  );
};

export default Groups