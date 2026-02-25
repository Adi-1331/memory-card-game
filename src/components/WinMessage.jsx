import React from 'react'

const WinMessage = ({moves}) => {
  return (
    <div className='win-message'>
        <h1>Congratulations!</h1>
        <p>You completed the games in {moves} moves!</p>
    </div>
  )
}

export default WinMessage