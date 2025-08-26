import React from 'react'
import  './Accordion.css'
import Accordion from 'react-bootstrap/Accordion';

export default function Accordiong() {
  return (
    <div>
        <div className="fluid-container bgblueacc">
            <div className="row flex66">
                <div className="col-md-6 left6">
                    <h1><span>Frequently asked</span> <br />questions</h1>
                </div>
                <div className="col-md-6 right6">
                    <p>I understand that choosing the right Growth Consultant <br />is a crucial decision for your business. To help you<br /> make an informed choice, I have compiled a list of<br /> common questions asked.</p>
                </div>
            </div>


            <div className="accordin">
                 <Accordion className='acc1'>
      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>What is a Fractional CMO, and how can it benefit my business?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
          As a Fractional CMO, I provide part-time Chief Marketing Officer services to businesses that need expert marketing <br />
           leadership without the full-time commitment. This role involves optimizing and overseeing campaign strategies,<br /> developing a strategic vision, and making informed decisions based on data analysis.

        </Accordion.Body>
        
      </Accordion.Item>
      </Accordion>
       <Accordion className='acc1'>

      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>What is a Growth Consultation, and how can it help my business?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
          A Growth Consultation involves personalized sessions where I understand your business needs and challenges. I<br /> provide tailored 360-degree growth marketing strategies to help you start, grow, and scale your business<br /> effectively.
        </Accordion.Body>
      </Accordion.Item>
      </Accordion>
       <Accordion className='acc1'>
      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>How do you approach your role as a Fractional CMO?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
In my role as a Fractional CMO, I meticulously review and refine marketing processes while maintaining a clear<br />  focus. I develop strategies, offer expert guidance, and ensure that all decisions are data-driven to maximize ROI and<br />  achieve defined objectives.        </Accordion.Body>
      </Accordion.Item></Accordion>
       <Accordion className='acc1'>
      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>Can you work with existing marketing teams as a Fractional CMO?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
Yes, I can seamlessly integrate with your existing marketing team to provide leadership and strategic direction. My<br />  goal is to enhance their efforts, provide new insights, and drive growth through collaborative efforts.        </Accordion.Body>
      </Accordion.Item></Accordion>
       <Accordion className='acc1'>
      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>What types of businesses can benefit from your services as a Fractional CMO?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
Businesses of all sizes across various industries can benefit from my services. Whether you are a startup needing<br />  strategic guidance or an established company looking to optimize your marketing efforts, I can provide the<br />  expertise required to drive growth.    </Accordion.Body>  </Accordion.Item></Accordion>
 <Accordion className='acc1'>
      <Accordion.Item eventKey="0" className='headitem'>
        <Accordion.Header>How can Workflow Automations improve my business operations?</Accordion.Header>
        <Accordion.Body className='bodyacc'>
Workflow Automations using No Code tools can help automate repetitive tasks and streamline operations,<br />  boosting your productivity and allowing you to focus more on growth.
</Accordion.Body>
      </Accordion.Item>
    </Accordion>

            </div>


















        </div>

    </div>
  )
}
