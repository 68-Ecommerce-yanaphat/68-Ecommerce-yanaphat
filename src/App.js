//import logo from './logo.svg';
import myPro from'./Yanaphat.jpg';
import Student from'./component/student';
import './App.css';
import Header from './component/header';
import ReactState from './component/ReactState';
import FormText from './component/Form Text';
import RadioForm from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckBox';

function App() {
  return (
    <>
    <Header /> 
    <Student name='Yanaphat Ketkaew' no='2' section='ส1 ธด.4'/>
    <ReactState />
    <FormText/>
    <RadioForm/>
    <MultiCheckBox/>
    </>
  );
}

export default App;
