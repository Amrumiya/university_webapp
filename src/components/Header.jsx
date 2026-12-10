import { T } from '../texts'
import universityLogo from '../assets/logos/university_logo.jpg'
import instituteLogo from '../assets/logos/institute_logo.jpg'

function Header() {
  return (
    <header className="header">
      <div className="logo-box left">
        <img src={universityLogo} alt="University logo" />
      </div>

      <div className="title-block">
        <h1 className="title">{T.appName}</h1>
        <p className="tagline">{T.tagline}</p>
      </div>

      <div className="logo-box right">
        <img src={instituteLogo} alt="Institute logo" />
      </div>
    </header>
  )
}

export default Header