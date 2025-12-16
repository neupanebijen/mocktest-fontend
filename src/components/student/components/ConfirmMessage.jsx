import {Link} from 'react-router-dom'

const ConfirmMessage = ({startQuiz}) => {
	return(
		<>
			<p>Lorem ipsum dolor sit amet consectetur adipisicing, elit. 
				Officiis, veniam. Est nobis cum eos vero atque. Libero ex eveniet harum temporibus voluptatibus debitis, 
				eligendi incidunt dolor necessitatibus quidem. Inventore, quia.</p>
			<button onClick={() => startQuiz()}>Proceed</button>
			<Link to='../loadQuiz'><button>GoBack</button></Link>
		</>
	)
}

export default ConfirmMessage