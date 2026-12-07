import universityLogo from '../assets/logos/university_logo.jpg'
import instituteLogo from '../assets/logos/institute_logo.jpg'

const APP_NAME = 'University Quiz'
const TAGLINE = 'Test your knowledge · Beat the clock'

function Header() {
  return (
    <header className="header">
      <div className="logo-box left">
        <img src={universityLogo} alt="University logo" />
      </div>

      <div className="title-block">
        <h1 className="title">{APP_NAME}</h1>
        <p className="tagline">{TAGLINE}</p>
      </div>

      <div className="logo-box right">
        <img src={instituteLogo} alt="Institute logo" />
      </div>
    </header>
  )
}

export default Header