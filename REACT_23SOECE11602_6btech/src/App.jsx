import GreetingClass from './22ndDec/fisrt_class'
import UserCard1Class from "./22ndDec/usercardcomp";
import ContactList from "./ContactList.jsx";
import Contactlist2 from "./Contactlist2.jsx";
import Bookmanager from "./bookmanager.jsx"
//import Bookmanager2 from "./bookmanager2.jsx"
import Calculator from "./calculator.jsx";
import Pagination from './pages.jsx';
<br/>
import Calc from './calc.jsx';
import Pag from './pag.jsx';
import Hooks from './26dec/hooks.jsx';
import Hooks4 from './26dec/hooks4.jsx';


function App() {

  return (
    <>
    
    <h1>Hello, World2</h1>
        <input type = "color"/>
        <br/>
         <br/>
        <input type = "email"/>
        <br/>
         <br/>
        <input type = "number"/>
        <br/>
         <br/>
        <input type = "date"/>
        <br/>
        <br/>
        <input type = "file"/>
        <br/>
         <br/>
        <input type = "range"/>
        <br/>     
        <input type = "gender"/>
        <br/>
        <GreetingClass/>
        <UserCard1Class/>
        <ContactList/>
        <Contactlist2/>
        <Bookmanager/>
        <Calculator/>
        <Calc/>
        <Pagination/>
        <Pag/>
        <Hooks/>
        <Hooks4/>
        {/* <Bookmanager2/> */}

    </>
  )
}
export default App;
