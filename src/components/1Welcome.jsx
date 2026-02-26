import React from 'react'
import '../style/welcome.css'

const Welcome = (props) => {

    console.log("In welcome");

    return(
        <div className="welcome-container">
            <div className="welcome-getstarted">
                <h1>Welcome to paradise nursery</h1>
                <hr />
                <button onClick={() => {props.navi(false)}}>Get Started</button>
            </div>
            <div className="welcome-description">
                <p>The Botanical Home Store is solely owned and operated by Bella, a mom, wildlife Ecologist, and nature enthusiast located in the heart of Florida. 

Her journey to environmentalism began when she started her first job at a plant nursery and hydroponics store at the age of 16. This eventually lead her to achieve a degree in Wildlife Ecology and Conservation from the University of Florida, which opened the doors to a variety of environmental work. After college, Bella started working as a Biological Scientist for a small environmental consulting firm in Gainesville doing wildlife surveys, wetland delineations, threatened and endangered species protection, and more.

But Bella saw that environmentalism was not just a career choice, it was a lifestyle, and one that was not easily adopted in today's world. After becoming a mother and through years of running a family household, she saw how difficult and time-consuming it was to be a conscious consumer. With her dream of making a change, paired with her environmental knowledge, she knew she could make a greater impact on the environment starting by making conscious consumerism easy for all. Thus, The Botanical Home Store was born. </p>
            </div>
        </div>
    )
}

export default Welcome;