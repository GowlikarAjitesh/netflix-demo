import './middleComponent.css'
export default function MiddleBlock(){
    return (
        <div className="hero-container">
            <h1>Unlimited movies, 
                <br/>shows, and more</h1>
            <h3>Starts at ₹149. Cancel at any time.</h3>
            <h5>Ready to watch? Enter your email to create or restart your membership.</h5>

            <div className="input-block">
                <input type="text" placeholder="Email address"/>
                <button type="button" className="get-started-btn">
                    <span>Get Started</span>
                    <div>
                        <svg viewBox="0 0 1024 1024" className="icon"  version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M256 120.768L306.432 64 768 512l-461.568 448L256 903.232 659.072 512z" fill="currentColor" /></svg>
                    </div>
                </button>
            </div>
        </div>
    )
}