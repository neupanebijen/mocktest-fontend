const Logout = ({clearToken}) => {
	return (
		<button onClick={() => clearToken()}>Logout</button>
	)
}

export default Logout