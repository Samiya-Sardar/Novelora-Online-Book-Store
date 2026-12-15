import "../assets/Css/MysticalLoader.css";

function MysticalLoader({ text = "Conjuring pages...", fullPage = false }) {
    return (
        <div className={`mystical-loader-wrapper ${fullPage ? "full-page" : ""}`}>
            <div className="mystical-wisp-stage" role="status" aria-label={text}>
                <div className="wisp-halo"></div>
                <svg className="wisp-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="noveloraWispGold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.95" />
                            <stop offset="45%" stopColor="#F2B53A" stopOpacity="1" />
                            <stop offset="100%" stopColor="#D49B2A" stopOpacity="0.15" />
                        </linearGradient>
                        <filter id="wispGlow" x="-30%" y="-30%" width="160%" height="160%">
                            <feGaussianBlur stdDeviation="3.2" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    <circle
                        className="wisp-track"
                        cx="60"
                        cy="60"
                        r="42"
                        stroke="rgba(242, 181, 58, 0.14)"
                        strokeWidth="2"
                    />
                    <path
                        className="wisp-ribbon wisp-ribbon-1"
                        d="M60 16 C86 16, 104 36, 102 60 C100 84, 80 104, 56 102"
                        stroke="url(#noveloraWispGold)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        filter="url(#wispGlow)"
                    />
                    <path
                        className="wisp-ribbon wisp-ribbon-2"
                        d="M60 104 C34 104, 16 84, 18 60 C20 36, 40 16, 64 18"
                        stroke="url(#noveloraWispGold)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        filter="url(#wispGlow)"
                    />
                    <circle className="wisp-spark spark-1" cx="60" cy="18" r="3" fill="#FFF3C4" />
                    <circle className="wisp-spark spark-2" cx="98" cy="60" r="2.2" fill="#F2B53A" />
                    <circle className="wisp-spark spark-3" cx="22" cy="60" r="2.2" fill="#F2B53A" />
                </svg>
                <div className="wisp-core-orb">
                    <span className="wisp-diamond"></span>
                </div>
            </div>
            {text && <p className="mystical-loader-text">{text}</p>}
        </div>
    );
}

export default MysticalLoader;
