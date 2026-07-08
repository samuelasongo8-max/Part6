const Button = ({ handleClick, text }) => {
  return (
    <button className="feedback-button" onClick={handleClick}>
      {text}
    </button>
  )
}

export default Button
