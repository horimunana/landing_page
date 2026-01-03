 import heroImage from "../../assets/images/hero image.png"
 import {fetchData} from '../../index.js'
 import "./heroPage.css"
function HeroPage() {
  return (
     <div className="container_hero_section">
        <div className="container_paragraph">
            <h1 className="title_hero">Lesson and insight <br /> <span className="span_text">from 8 years</span> </h1>
            <p className="paragraph">Where to grow your business as a programmer: site or social media?</p>
            <button className="register_btn" onClick={fetchData} >Register</button>
        </div>
        <img className="hero-image" src={heroImage} alt="hero image"/>
     </div>
  )
}

export default HeroPage;