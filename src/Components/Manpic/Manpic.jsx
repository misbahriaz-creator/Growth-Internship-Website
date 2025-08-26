import React from 'react'
import './Manpic.css'
import guy from '../Images/guypic.webp'
import Button from 'react-bootstrap/Button';
export default function Manpic() {
  return (
    <div>
        <div className="fluid-container guypicbg">
            <div className="row flexguy">
                <div className="col-md-6 leftpicguy">
                    <img src={guy} alt="" />
                </div>
                <div className="col-md-6 rightguydiv">


                    <h1>I am Vikas:Your <br /> <span>Growth Marketing Expert</span></h1>
                    <p>I am a Growth Marketer with 8+ years of experience in developing creative<br /> marketing strategies that drive growth and increase revenue.<br />
My expertise lies in steering Founders with Startup Consultations, SEO, PPC,<br /> Email + Whatsapp Marketing, Workflow automations, Analytics and so on.</p>
<p>Being an Expert Growth Consultant, I pride myself on my ability to upskill,<br /> think creatively and find unique digital marketing solutions to complex<br /> marketing challenges.</p>
<p>As a Fractional CMO leading the founder’s marketing team, my primary goal<br />  is to meticulously review and refine our marketing processes while<br />  maintaining a clear focus. In my role as a vCMO, I am committed to optimising<br />  and overseeing campaign strategies, developing a strategic vision, offering<br />  expert guidance, and making informed decisions based on data analysis and <br /> foresight.</p>
                <Button variant="light">Schedule a call today!</Button>
                </div>
            </div>
        </div>

    </div>
  )
}
