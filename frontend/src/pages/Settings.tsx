
import { useEffect, useState } from 'react';

import {
    Save,
    ShieldCheck,
    Cloud,
    Trash2
} from 'lucide-react';

import { api } from '../services/api';

import type { Preferences } from '../types';


const initial: Preferences = {
    language: 'English',
    mode: 'Normal',
    theme: 'dark',
    store_images: false
};


export default function Settings({
    onSaved
}: {
    onSaved?: (p: Preferences) => void
}) {

    const [p, setP] = useState(initial);
    const [status, setStatus] = useState('');
    const [health, setHealth] = useState<any>(null);


    useEffect(() => {

        api.settings()
            .then(x => {

                setP({
                    ...x,
                    theme: 'dark'
                });

                localStorage.setItem(
                    'ua_store_images',
                    String(x.store_images)
                );

            })
            .catch(() => {});


        api.request('/capabilities')
            .then(setHealth)
            .catch(() => {});

    }, []);


    const save = async () => {

        try {

            const saved = await api.saveSettings({
                ...p,
                theme: 'dark'
            });

            setP(saved);

            localStorage.setItem(
                'ua_store_images',
                String(saved.store_images)
            );

            localStorage.setItem(
                'ua_preferences',
                JSON.stringify(saved)
            );

            onSaved?.(saved);

            setStatus('Preferences saved.');

        } catch (e) {

            setStatus(
                e instanceof Error
                    ? e.message
                    : 'Could not save preferences.'
            );

        }

    };


    return (

        <div className="page-content">

            <div className="page-heading">

                <div>

                    <span className="eyebrow">
                        MAKE IT YOURS
                    </span>

                    <h1>
                        Settings
                    </h1>

                    <p>
                        Choose how Understand Anything explains
                        the objects you discover.
                    </p>

                </div>

            </div>


            {/* EXPLANATION SETTINGS */}

            <section className="settings-card">

                <h2>
                    Explanation preferences
                </h2>


                <label>
                    Preferred language

                    <select
                        value={p.language}

                        onChange={e =>
                            setP({
                                ...p,
                                language: e.target.value
                            })
                        }
                    >

                        {[
                            'English',
                            'Urdu',
                            'Arabic',
                            'Spanish',
                            'French',
                            'German',
                            'Chinese',
                            'Japanese',
                            'Korean',
                            'Hindi',
                            'Portuguese',
                            'Italian',
                            'Turkish',
                            'Russian',
                            'Bengali',
                            'Indonesian'
                        ].map(language => (

                            <option key={language}>
                                {language}
                            </option>

                        ))}

                    </select>

                </label>


                <label>
                    Explanation mode

                    <select
                        value={p.mode}

                        onChange={e =>
                            setP({
                                ...p,
                                mode: e.target.value
                            })
                        }
                    >

                        {[
                            'Very Simple',
                            'Normal',
                            'Detailed',
                            'Professional',
                            'Child-Friendly'
                        ].map(mode => (

                            <option key={mode}>
                                {mode}
                            </option>

                        ))}

                    </select>

                </label>


                <div className="fixed-theme">

                    <span>
                        Application theme
                    </span>

                    <b>
                        Black + Yellow + White
                    </b>

                    <span className="theme-swatches">
                        <i className="swatch-black" />
                        <i className="swatch-yellow" />
                        <i className="swatch-white" />
                    </span>

                </div>


                <button
                    className="btn btn-primary"
                    onClick={save}
                >

                    <Save size={16} />
                    Save preferences

                </button>


                {status && (
                    <p className="settings-status">
                        {status}
                    </p>
                )}

            </section>


            {/* AI STATUS */}

            {/* <section className="settings-card">

                <h2>
                    <Cloud />
                    AI provider status
                </h2>

                <p>
                    Provider: {health?.provider || 'Cloudflare Workers AI'}
                </p>

                <p>
                    Model: {health?.model || 'Configured on backend'}
                </p>

                <p>
                    Status:{' '}

                    {health?.ai_configured
                        ? (
                            <span className="status-good">
                                Credentials configured
                            </span>
                        )
                        : (
                            <span className="status-warn">
                                Credentials not configured
                            </span>
                        )
                    }

                </p>

                <small>
                    API tokens are never returned to the browser.
                    Add credentials only in backend/.env.
                </small>

            </section> */}


            {/* PRIVACY */}

            {/* <section className="settings-card">

                <h2>
                    <ShieldCheck />
                    Privacy
                </h2>

                <p>
                    Images are sent to Cloudflare Workers AI
                    when you choose to analyze them.
                    Images are not stored in history by default.
                </p>


                <label className="check-row">

                    <input
                        type="checkbox"

                        checked={p.store_images}

                        onChange={e =>
                            setP({
                                ...p,
                                store_images: e.target.checked
                            })
                        }
                    />

                    Store uploaded image with history (optional)

                </label>


                <button
                    className="btn btn-secondary"
                    onClick={save}
                >
                    Save privacy preference
                </button>

            </section> */}


            {/* DATA CONTROLS */}

            <section className="settings-card danger-card">

                <h2>
                    <Trash2 />
                    Data controls
                </h2>

                <p>
                    Delete your discovery history.
                </p>

                <button
                    className="btn btn-danger"

                    onClick={async () => {

                        if (confirm('Delete all discovery history?')) {

                            await api.clearHistory();

                            setStatus('History deleted.');

                        }

                    }}
                >

                    Delete all history

                </button>

            </section>

        </div>

    );

}
