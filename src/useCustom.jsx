import React, { useState } from 'react'

const useCustom = () => {
  const [count,setCount]=useState(0)
  return {count}
}

export default useCustom
