import React, { useEffect } from 'react'

function Chat() {
    useEffect(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}, [])

  return (
    <div>
      Chat
    </div>
  )
}

export default Chat
