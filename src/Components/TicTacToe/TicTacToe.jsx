import React from 'react' 
import './TicTacToe.css'
import circle_icon from '../Assets/circulo.jpg '  
import cross_icon from '../Assets/x.jpg'      
const TicTacToe = () => {
    return (
        <div className='container'>
            <h1 className="title">Tic Tac Toe Game In <span>React</span></h1>
            <div className="board">

            </div>
            <button className="reset">Reset</button>
        </div>
    )
}

export default TicTacToe