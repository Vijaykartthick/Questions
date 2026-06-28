import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import SubscriptIcon from '@mui/icons-material/Subscript';
import './Q.css'

const QustionAndAnswer = ({qustion1,answer1,index}) => {
  

  let [Bool,SetBool] = useState(true)

  let Handle = ()=>{
    SetBool(!Bool)
  }

  return (
    <div>
    <div className='conatiner'>
      <button onClick={Handle} className={Bool ? "Qustion" : "Answer"}>
        <div >{index+1}.{qustion1}</div>
        <div>{Bool ? "" :answer1}</div>
        
        </button> 

    </div>
    </div>
  )
}

export default QustionAndAnswer
