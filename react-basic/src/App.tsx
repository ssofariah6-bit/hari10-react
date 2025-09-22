//arrow function
/*const App = () => {
  return <h1>Hello World</h1>
}
export default App*/

//function declaration
/*function App1(){
  return <h2>Welcome to the website</h2>
}
export default App1*/


import Welcome from "./component/welcome";
import Header from "./component/headerCustom";
import Profile from "./component/profileCard";
import Counter1 from "./component/Counter";

function App() {
    return (
    <>
    <Header />
    <h1>Selamat Datang</h1>
    <Welcome /> 
    <Counter1 />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    <Profile />
    
    </>
    );
};
export default App