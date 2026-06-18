import profile from './assets/Favour.png.jpeg'
import './App.css'

function App() {
 // const [count, setCount] = useState(0)

  return (
   <>
    <div className='image-container'>
    <img src={profile} alt='profile'/>
    </div>
    <h1>FAVOUR WILSON</h1>
  
    <p>My Github Profile<a href= "https://github.com/Favienspires">Tap Here</a></p>
    
   </>
  )
}
export default App