

import 'bootstrap/dist/css/bootstrap.min.css';
import './style/app.css';

import { Button } from 'react-bootstrap'
import { ToastContainer, toast } from 'react-toastify'

import Stage1 from './components/stage_one';
import Stage2 from './components/stage_two';

import { HadiContext } from './context/test';
import { useContext } from 'react';

const App = () => {
  const context = useContext(HadiContext);




  const handleClick = () => {
    toast("hi am working here")
  }

  return (
    <>
   
      <div className='wrapper'>
        <div className='center-wrapper'>
            <h1>Who pays the bill?</h1>

            {context.state == 1 ? <Stage1 /> : <Stage2 />}

        </div>
      </div>


      <ToastContainer />
    </>
  )
}

export default App