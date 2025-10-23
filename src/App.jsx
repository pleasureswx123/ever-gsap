import { Link, Outlet } from 'react-router-dom';

function App() {
	return (
		<>
			<Outlet />
			{/*<div className="app">*/}
			{/*	/!*<nav>*!/*/}
			{/*	/!*	<Link to="/home" style={{ marginRight: '16px' }}>首页</Link>*!/*/}
			{/*	/!*	<Link to="/about">关于页</Link>*!/*/}
			{/*	/!*</nav>*!/*/}
			{/*	<main style={{marginTop: '20px'}}>*/}
			{/*		<Outlet />*/}
			{/*	</main>*/}
			{/*</div>*/}
		</>
	);
}
export default App;
