import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollWindow() {
    const path= useLocation();
  useEffect(()=>{
    window.scrollTo({top:0,left:0,behavior:"auto"})
  },[path])
}
