
import { Link } from 'react-router-dom';

import {
    Aperture,
    ArrowRight,
    Camera,
    ShieldCheck,
    Sparkles,
    ScanEye,
    Lightbulb,
    Search,
    Zap,
    Languages,
    ChevronRight
} from 'lucide-react';


export default function Landing() {

    return (

        <div className="landing">

            <header className="landing-nav">

                <Link to="/" className="brand">

                    <span className="brand-mark">
                        <Aperture />
                    </span>

                    Understand Anything

                </Link>


                <nav>
                    <a href="#how">How it works</a>
                    <a href="#features">Features</a>
                    <a href="#privacy">Privacy</a>
                </nav>


                <div>

                    <Link className="nav-login" to="/auth">
                        Sign in
                    </Link>

                    <Link className="btn btn-primary" to="/app">
                        Start understanding
                        <ArrowRight size={16} />
                    </Link>

                </div>

            </header>


            {/* HERO */}

            <section className="hero">

                <div className="hero-copy">

                    <span className="eyebrow">
                        <Sparkles size={14} />
                        YOUR WORLD, EXPLAINED
                    </span>


                    <h1>
                        See something?
                        <br />
                        <span>Know what it is.</span>
                    </h1>


                    <p>
                        Snap a photo of anything unfamiliar.
                        Discover its real name, what it does,
                        how it works and how to use it —
                        explained in simple words.
                    </p>


                    <div className="hero-actions">

                        <Link
                            to="/app"
                            className="btn btn-primary btn-large"
                        >
                            Identify anything
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href="#how"
                            className="btn btn-secondary btn-large"
                        >
                            See how it works
                        </a>

                    </div>


                    <div className="hero-proof">

                        <span>
                            <ShieldCheck size={16} />
                            You control what you share
                        </span>

                        <span>
                            <ScanEye size={16} />
                            Image-based discovery
                        </span>

                    </div>

                </div>


                {/* ANIMATED VISUAL */}

                <div className="hero-visual">

                    <div className="visual-glow" />


                    <div className="mock-window">

                        <div className="mock-top">
                            <span />
                            <span />
                            <span />

                            <small>
                                UNDERSTAND ANYTHING / AI SCANNER
                            </small>
                        </div>


                        <div className="mock-image">

                            <div className="mock-appliance">

                                <div className="machine-screen">
                                    ?
                                </div>

                                <div className="machine-knob" />

                                <div className="machine-door" />

                                <div className="machine-controls">
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                </div>

                            </div>


                            <div className="scan-line" />

                            <span className="scan-tag">
                                Object identified
                            </span>

                        </div>


                        <div className="mock-answer">

                            <div className="answer-icon">
                                <Sparkles size={16} />
                            </div>

                            <div>
                                <b>
                                    Found it. Here's what it does.
                                </b>

                                <p>
                                    Real-world objects, explained step by step.
                                </p>
                            </div>

                        </div>

                    </div>


                    <div className="float-chip chip-one">
                        <Camera size={15} />
                        Camera ready
                    </div>

                    <div className="float-chip chip-two">
                        <Lightbulb size={15} />
                        Curiosity solved
                    </div>

                </div>

            </section>


            {/* CATEGORIES */}

            <section className="trust-strip">

                <span>
                    ONE PHOTO. A WHOLE LOT OF CLARITY.
                </span>

                <div>
                    <b>Gadgets</b>
                    <b>Tools</b>
                    <b>Machines</b>
                    <b>Plants</b>
                    <b>Everyday objects</b>
                </div>

            </section>


            {/* HOW IT WORKS */}

            <section id="how" className="section-block">

                <div className="section-heading">

                    <span className="eyebrow">
                        SIMPLE BY DESIGN
                    </span>

                    <h2>
                        From curiosity to clarity
                        <br />
                        <span>in three simple steps.</span>
                    </h2>

                </div>


                <div className="steps-grid">

                    <div className="step-card">

                        <span>01</span>

                        <Camera />

                        <h3>
                            Take or upload a photo
                        </h3>

                        <p>
                            Capture the unfamiliar object or choose
                            an image from your device.
                        </p>

                    </div>


                    <div className="step-card">

                        <span>02</span>

                        <ScanEye />

                        <h3>
                            AI identifies the object
                        </h3>

                        <p>
                            Cloudflare AI examines its shape,
                            labels, parts and visual clues.
                        </p>

                    </div>


                    <div className="step-card">

                        <span>03</span>

                        <Sparkles />

                        <h3>
                            Understand how it works
                        </h3>

                        <p>
                            Learn its name, purpose, features,
                            usage and safety tips. Then ask more.
                        </p>

                    </div>

                </div>

            </section>


            {/* FEATURES */}

            <section
                id="features"
                className="section-block feature-section"
            >

                <div className="section-heading">

                    <span className="eyebrow">
                        ONE TOOL. MANY ANSWERS.
                    </span>

                    <h2>
                        Make the unfamiliar
                        <br />
                        <span>feel understandable.</span>
                    </h2>

                </div>


                <div className="feature-grid">

                    <div>
                        <Search />
                        <h3>Name that thing</h3>
                        <p>
                            Find out what an unfamiliar object
                            is actually called.
                        </p>
                    </div>


                    <div>
                        <Lightbulb />
                        <h3>Discover its purpose</h3>
                        <p>
                            Understand what it is designed
                            to do and why it exists.
                        </p>
                    </div>


                    <div>
                        <Zap />
                        <h3>Learn how it works</h3>
                        <p>
                            Explore its visible parts,
                            features and basic working principle.
                        </p>
                    </div>


                    <div>
                        <Languages />
                        <h3>Understand your way</h3>
                        <p>
                            Get explanations in your preferred
                            language and level of detail.
                        </p>
                    </div>

                </div>

            </section>


            {/* PRIVACY */}

            <section id="privacy" className="privacy-band">

                <ShieldCheck size={28} />

                <div>

                    <h2>
                        Your image. Your choice.
                    </h2>

                    <p>
                        Images are sent to Cloudflare Workers AI
                        only when you choose to analyze them.
                        By default, image bytes are not saved
                        in your analysis history.
                    </p>

                </div>

                <Link to="/privacy">
                    Read privacy details
                    <ChevronRight size={16} />
                </Link>

            </section>


            {/* FOOTER */}

            <footer className="landing-footer">

                <Link to="/" className="brand">

                    <span className="brand-mark">
                        <Aperture />
                    </span>

                    Understand Anything

                </Link>

                <span>
                    Snap. Identify. Understand.
                </span>

                <div>
                    <Link to="/about">About</Link>
                    <Link to="/privacy">Privacy</Link>
                    <Link to="/terms">Terms</Link>
                </div>

                <small>
                    © {new Date().getFullYear()} Understand Anything
                </small>

            </footer>

        </div>

    );

}
