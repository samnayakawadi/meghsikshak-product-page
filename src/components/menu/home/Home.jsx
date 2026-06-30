import AdvancedFeatures from "./components/AdvancedFeatures"
import Features from "./components/Features"
import GetInTouch from "./components/GetInTouch"
import Hero from "./components/Hero"
import Organizations from "./components/Organizations"
import Stats from "./components/Stats"
import TrustedBy from "./components/TrustedBy"
// import TrustedBy2 from "./components/TrustedBy2"
// import CustomerCarousel from "./components/CustomerCarousel"

const Home = ({ darkMode }) => {
    return (
        <div className="w-full">
            <Hero darkMode={darkMode} />
            {/* <div id="statistics">
                <Stats darkMode={darkMode} />
            </div> */}
            <div id="organizations">
                <Organizations darkMode={darkMode} />
            </div>
            <div id="highlights">
                <Features darkMode={darkMode} />
            </div>
            <div id="features">
                <AdvancedFeatures darkMode={darkMode} />
            </div>
            <div id="clients">
                <TrustedBy darkMode={darkMode} />
            </div>
            {/* Do Not Remove This */}
            {/* <div>
                <CustomerCarousel />
            </div> */}
            <div id="contact">
                <GetInTouch darkMode={darkMode} />
            </div>
        </div>
    )
}

export default Home