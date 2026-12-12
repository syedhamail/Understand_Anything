
import { useEffect, useState } from 'react';

import {
    Upload,
    Camera,
    Image as ImageIcon,
    Send,
    Copy,
    Download,
    RotateCcw,
    LoaderCircle,
    Sparkles,
    ScanEye
} from 'lucide-react';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { api } from '../services/api';
import CameraCapture from './CameraCapture';


type Props = {
    mode: string;
    language: string;
    onResult: (x: any) => void;
    onNeedAuth: () => void;
    initialResult?: any;
};


export default function Workspace({
    mode,
    language,
    onResult,
    initialResult
}: Props) {

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState('');

    const [question, setQuestion] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [camera, setCamera] = useState(false);
    const [result, setResult] = useState<any>(initialResult || null);

    const [follow, setFollow] = useState('');
    const [chat, setChat] = useState<any[]>([]);
    const [busy, setBusy] = useState(false);


    useEffect(() => {

        if (initialResult) {
            setResult(initialResult);
            setFile(null);
            setPreview('');
        }

    }, [initialResult]);


    const choose = (selected?: File) => {

        if (!selected) return;

        const allowed = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowed.includes(selected.type)) {
            setError('Please choose a JPG, PNG or WEBP image.');
            return;
        }

        if (selected.size > 15 * 1024 * 1024) {
            setError('Image must be 15 MB or smaller.');
            return;
        }

        setError('');

        setFile(selected);
        setPreview(URL.createObjectURL(selected));

        setResult(null);
        setChat([]);
    };


    const analyze = async () => {

        if (!file) return;

        setLoading(true);
        setError('');

        try {

            const response = await api.analyze(
                file,
                question,
                mode,
                language,
                localStorage.getItem('ua_store_images') === 'true'
            );

            setResult(response);
            onResult(response);

        } catch (e) {

            setError(
                e instanceof Error
                    ? e.message
                    : 'Object identification failed.'
            );

        } finally {

            setLoading(false);

        }
    };


    const ask = async () => {

        if (!follow.trim() || !result) return;

        const questionText = follow.trim();

        setFollow('');

        setChat(previous => [
            ...previous,
            {
                role: 'user',
                content: questionText
            }
        ]);

        setBusy(true);

        try {

            const response = await api.followUp(
                result.id,
                questionText,
                mode,
                language
            );

            setChat(previous => [
                ...previous,
                {
                    role: 'assistant',
                    content: response.answer
                }
            ]);

        } catch (e) {

            setError(
                e instanceof Error
                    ? e.message
                    : 'Could not send your question.'
            );

        } finally {

            setBusy(false);

        }
    };


    const copyResult = async () => {

        await navigator.clipboard.writeText(
            result?.result || ''
        );

    };


    const downloadResult = () => {

        const blob = new Blob(
            [result?.result || ''],
            { type: 'text/markdown' }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = url;
        link.download = 'understand-anything-discovery.md';

        link.click();

        URL.revokeObjectURL(url);

    };


    return (

        <div className="workspace">

            {/* HEADER */}

            <div className="workspace-head">

                <div>

                    <span className="eyebrow">
                        <Sparkles size={13} />
                        AI DISCOVERY STUDIO
                    </span>

                    <h1>
                        What is this thing?
                    </h1>

                    <p>
                        Show us anything unfamiliar.
                        Discover its name, purpose and how it works.
                    </p>

                </div>

                {/* <span className="online-pill">
                    <i />
                    Cloudflare AI
                </span> */}

            </div>


            {/* INTRODUCTION */}

            <div className="discovery-note">

                <ScanEye />

                <div>

                    <b>
                        Not just a description. Real understanding.
                    </b>

                    <span>
                        We identify the object first, then explain
                        what it does, how it works and how to use it.
                        If we cannot identify it confidently, we will say so.
                    </span>

                </div>

            </div>


            {/* IMAGE UPLOAD */}

            <div
                className="upload-card"

                onDragOver={e => e.preventDefault()}

                onDrop={e => {
                    e.preventDefault();
                    choose(e.dataTransfer.files[0]);
                }}
            >

                {preview ? (

                    <div className="preview-wrap">

                        <img
                            src={preview}
                            alt="Selected object"
                        />

                        <button
                            className="remove-preview"

                            onClick={() => {
                                setFile(null);
                                setPreview('');
                            }}
                        >

                            <RotateCcw size={16} />
                            Choose another image

                        </button>

                    </div>

                ) : (

                    <div className="drop-content">

                        <div className="upload-icon">
                            <ImageIcon size={28} />
                        </div>

                        <h2>
                            Show us something you don't understand
                        </h2>

                        <p>
                            Upload a photo or take one with your camera.
                        </p>

                        <div className="upload-actions">

                            <label className="btn btn-primary">

                                <Upload size={17} />
                                Choose image

                                <input
                                    hidden
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"

                                    onChange={e =>
                                        choose(e.target.files?.[0])
                                    }
                                />

                            </label>


                            <button
                                className="btn btn-secondary"

                                onClick={() => setCamera(true)}
                            >

                                <Camera size={17} />
                                Open camera

                            </button>

                        </div>

                        <small>
                            JPG, PNG or WEBP · Maximum 15 MB
                        </small>

                    </div>

                )}

            </div>


            {/* ANALYZE BUTTON */}

            {file && (

                <div className="question-row">

                    <input
                        value={question}
                        onChange={e => setQuestion(e.target.value)}

                        placeholder="Optional: Ask something specific about this object..."
                    />

                    <button
                        className="btn btn-primary"

                        onClick={analyze}
                        disabled={loading}
                    >

                        {loading
                            ? <LoaderCircle className="spin" />
                            : <Sparkles size={17} />
                        }

                        {loading
                            ? 'Identifying...'
                            : 'Identify & explain'
                        }

                    </button>

                </div>

            )}


            {/* ERROR */}

            {error && (

                <div className="error-banner">
                    {error}
                </div>

            )}


            {/* LOADING */}

            {loading && (

                <div className="loading-card">

                    <div className="loader-orbit" />

                    <div>

                        <b>
                            Identifying your object...
                        </b>

                        <span>
                            Examining shape, labels, parts and visual clues.
                        </span>

                    </div>

                </div>

            )}


            {/* AI RESULT */}

            {result && (

                <section className="result-card">

                    <div className="result-head">

                        <div>

                            <span className="eyebrow">
                                YOUR DISCOVERY
                            </span>

                            <h2>
                                {result.title || 'Here is what we found'}
                            </h2>

                        </div>


                        <div className="result-tools">

                            <button
                                className="icon-btn"
                                onClick={copyResult}
                                title="Copy"
                            >
                                <Copy />
                            </button>

                            <button
                                className="icon-btn"
                                onClick={downloadResult}
                                title="Download"
                            >
                                <Download />
                            </button>

                        </div>

                    </div>


                    <article className="markdown">

                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {result.result}
                        </ReactMarkdown>

                    </article>


                    {/* FOLLOW-UP CHAT */}

                    <div className="chat-area">

                        <h3>
                            Still curious? Ask more.
                        </h3>

                        <p>
                            Ask follow-up questions about the identified object.
                        </p>


                        {chat.map((message, index) => (

                            <div
                                className={`chat-bubble ${message.role}`}
                                key={index}
                            >

                                {message.role === 'assistant'
                                    ? (
                                        <ReactMarkdown>
                                            {message.content}
                                        </ReactMarkdown>
                                    )
                                    : message.content
                                }

                            </div>

                        ))}


                        <div className="chat-input">

                            <input
                                value={follow}

                                onChange={e =>
                                    setFollow(e.target.value)
                                }

                                onKeyDown={e => {
                                    if (e.key === 'Enter') ask();
                                }}

                                placeholder="What else can this do?"
                            />


                            <button
                                className="btn btn-primary"

                                disabled={busy || !follow.trim()}

                                onClick={ask}
                            >

                                {busy
                                    ? <LoaderCircle className="spin" />
                                    : <Send size={17} />
                                }

                                Ask

                            </button>

                        </div>

                    </div>

                </section>

            )}


            {/* CAMERA */}

            {camera && (

                <CameraCapture

                    onClose={() => setCamera(false)}

                    onCapture={file => {
                        choose(file);
                        setCamera(false);
                    }}

                />

            )}

        </div>

    );

}
