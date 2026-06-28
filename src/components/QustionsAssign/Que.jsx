import React from 'react'
import { Data } from './qndata'
import QustionAndAnswer from './QustionAndAnswer'
import './Q.css'
import { Height } from '@mui/icons-material'


const Que = () => {
    
  return (
    <div className='all'>
        <div className='LOGO'>
          <h1 className='name'>IMPORATAN 50 QUESTIONS</h1>
          </div>
          <div className='line'></div>
        <div>
            {Data.map((elem,index)=>{
            let {id,question,answer,category} = elem
            return(
                
                <div>
                <QustionAndAnswer 
                qustion1={question}
                answer1={answer}
                index={index}
                />
                </div>
            )
        })}
      </div>
    </div>
  )
}

export default Que
