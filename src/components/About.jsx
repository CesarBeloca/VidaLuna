import { aboutTexts } from "../data/aboutTexts.js";
import {useLanguage} from "../LanguageContext.jsx";

export default function About() {
    const { lang } = useLanguage();
    const text = aboutTexts[lang] || aboutTexts.en;

    return (
        <div className="about-container">
            <div className="about-card">
                <div className="about-image">
                    <img src="/assets/images/vidaLuna_Bg.jpg" alt="Frederika Lopes Behul" />
                </div>
                <div className="about-text">
                    <h1>Frederika Lopes Behul</h1>
                    <p>{text}</p>
                </div>
            </div>
        </div>
    );
}

