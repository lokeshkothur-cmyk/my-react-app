import './index.css'

function About() {
    return (
        <div className='about-us-container' id ="about">
            <div className='img-details-container'>
                <img src = "https://technext.github.io/medi/img/about/1.jpg" className='about-img'/>
                <div className='details-container'>
                    <h2>Welcome to the <span>Modern Clinic!</span></h2>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita enim debitis ipsum saepe nulla. Ipsum, incidunt aliquam laudantium debitis quod distinctio aspernatur sint esse, libero explicabo maxime ex?</p>
                </div>
            </div>
        </div>
    )
}

export default About