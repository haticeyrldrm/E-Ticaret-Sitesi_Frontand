import React from 'react'
import {motion} from "motion/react"
import { AnimatePresence } from 'motion/react';
const TopBar = () => {
    const [dillerAcikmi,setDillerAcikmi]=useState(false);
    const [paralarAcikmi,setParalarAcikMi]=useState(false);
    const dillerGoster=()=>{
        setDillerAcikmi(!dillerAcikmi);
      
    };
    const paralariGoster =() =>{
        setParalarAcikMi(!paralarAcikmi);
      
    };
  return (
    <div className='flex justify-between items-center px-6  p-2.5 shadow '>
        <div className='flex justify-start items-center gap-5 text-sm'>
        <a href='/'>Hesap</a>
        <a href="/">Sipariş Takip</a>
        <a href ="/" > Destek </a>
        </div>
    <div className='flex justify-start  items-center gap-5 text-sm'>
    <div onClick={dillerGoster} className='flex justify-center cursor-pointer items-center gap-1  relative p-2.5 select-none'>
        <img src ="/img/turkey.png" className='size-6'alt="" />
        Türkçe
        <img src ="/img/array-down.png" className='size-3' alt=""/>
        <AnimatePresence>
         {dillerAcikmi &&(<motion.div
          initial={{scale:0,opacity:0}}
          animate={{scale:1, opacity:1}}
          exit={{scale:0 ,opacity:0}}
         className='absolute   top-full left-0 bg-amber-300 p-10'>
            Diller</motion.div> )} 
            </AnimatePresence>
    </div>
        </div >
        <div  onClick={paralariGoster} className='flex items-center cursor-pointer juatify-center gap-1 relative'>
            TRY
            <img src="/img/arrow-down.png "className='size-3'alt=""/>
            </div> 
            <AnimatePresence>
         {paralarAcikmi &&(<motion.div
          initial={{scale:0,opacity:0}}
          animate={{scale:1, opacity:1}}
          exit={{scale:0 ,opacity:0}}
         className='absolute   top-full -left-24 bg-amber-300 p-10'>
            Paralar</motion.div> )} 
            </AnimatePresence>
           
    </div>
    
  )
}

export default TopBar