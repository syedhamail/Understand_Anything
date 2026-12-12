
import type { Analysis, Preferences } from '../types';


const BASE = (
    import.meta.env.VITE_API_URL ||
    'https://understandsanything-backend.vercel.app'
).replace(/\/+$/, '');


const guestKey = 'ua_guest_id';


export function guestId() {

    let id = localStorage.getItem(guestKey);

    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(guestKey, id);
    }

    return id;
}


export function token() {
    return localStorage.getItem('ua_token');
}


export function setToken(value: string | null) {

    value
        ? localStorage.setItem('ua_token', value)
        : localStorage.removeItem('ua_token');

}


async function request<T>(
    path: string,
    init: RequestInit = {}
): Promise<T> {

    const headers = new Headers(init.headers);

    const currentToken = token();

    if (currentToken) {
        headers.set('Authorization', `Bearer ${currentToken}`);
    }

    if (!(init.body instanceof FormData) && init.body) {
        headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(
        `${BASE}/api${path}`,
        {
            ...init,
            headers
        }
    );

    const data = await response.json().catch(() => ({
        detail: 'The server returned an invalid response.'
    }));

    if (!response.ok) {
        throw new Error(
            data.detail || `Request failed (${response.status})`
        );
    }

    return data as T;
}


export const api = {

    request,

    signup: (email: string, password: string) =>
        request<any>(
            '/auth/signup',
            {
                method: 'POST',
                body: JSON.stringify({ email, password })
            }
        ),

    login: (email: string, password: string) =>
        request<any>(
            '/auth/login',
            {
                method: 'POST',
                body: JSON.stringify({ email, password })
            }
        ),

    health: () =>
        request<any>('/health'),

    history: () =>
        request<Analysis[]>(
            `/history?guest_id=${encodeURIComponent(guestId())}`
        ),

    historyItem: (id: number) =>
        request<any>(
            `/history/${id}?guest_id=${encodeURIComponent(guestId())}`
        ),

    deleteHistory: (id: number) =>
        request(
            `/history/${id}?guest_id=${encodeURIComponent(guestId())}`,
            { method: 'DELETE' }
        ),

    clearHistory: () =>
        request(
            `/history?guest_id=${encodeURIComponent(guestId())}`,
            { method: 'DELETE' }
        ),

    settings: (): Promise<Preferences> =>

        token()
            ? request<Preferences>('/settings')

            : Promise.resolve(
                JSON.parse(
                    localStorage.getItem('ua_preferences') || 'null'
                ) || {
                    language: 'English',
                    mode: 'Normal',
                    theme: 'dark',
                    store_images: false
                }
            ),

    saveSettings: (preferences: Preferences): Promise<Preferences> =>

        token()
            ? request<Preferences>(
                '/settings',
                {
                    method: 'PUT',
                    body: JSON.stringify(preferences)
                }
            )
            : Promise.resolve(preferences),


    // IMAGE ANALYSIS ONLY

    analyze: (
        file: File,
        question: string,
        mode: string,
        language: string,
        storeImage = false
    ) => {

        const form = new FormData();

        form.append('file', file);
        form.append('question', question);
        form.append('mode', mode);
        form.append('language', language);
        form.append('guest_id', guestId());
        form.append('store_image', String(storeImage));

        return request<any>(
            '/analyze/image',
            {
                method: 'POST',
                body: form
            }
        );
    },


    // TEXT TRANSLATION

    translate: (text: string, target: string) => {

        const form = new FormData();

        form.append('text', text);
        form.append('target_language', target);

        return request<any>(
            '/analyze/translate',
            {
                method: 'POST',
                body: form
            }
        );
    },


    // FOLLOW-UP QUESTIONS

    followUp: (
        analysis_id: number,
        question: string,
        mode: string,
        language: string
    ) => {

        return request<any>(
            '/analyze/follow-up',
            {
                method: 'POST',
                body: JSON.stringify({
                    analysis_id,
                    question,
                    mode,
                    language,
                    guest_id: guestId()
                })
            }
        );
    }

};
