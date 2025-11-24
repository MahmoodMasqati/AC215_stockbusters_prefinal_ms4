import { BASE_API_URL, uuid } from "./Common";
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

console.log("BASE_API_URL:", BASE_API_URL)

// Create an axios instance with base configuration
const api = axios.create({
    baseURL: BASE_API_URL
});
// Add request interceptor to include session ID in headers
api.interceptors.request.use((config) => {
    var sessionId = localStorage.getItem('userSessionId');
    if (sessionId) {
        config.headers['X-Session-ID'] = sessionId;
    } else {
        sessionId = uuidv4();
        localStorage.setItem('userSessionId', sessionId);
        config.headers['X-Session-ID'] = sessionId;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

const DataService = {
    Init: function () {
        // Any application initialization logic comes here
    },
    //GetPodcasts: async function (limit) {
    //    return await api.get("/podcasts/?limit=" + limit);
    //},
    //GetPodcast: async function (podcast_id) {
    //    return await api.get("/podcasts/" + podcast_id);
    //},
    //GetPodcastAudio: function (audio_path) {
    //    return BASE_API_URL + "/podcasts/audio/" + audio_path;
    //},
    //GetNewsletters: async function (limit) {
    //    return await api.get("/newsletters/?limit=" + limit);
    //},
    //GetNewsletter: async function (newsletter_id) {
    //    return await api.get("/newsletters/" + newsletter_id);
    //},
    //GetNewsletterImage: function (image_path) {
    //    return BASE_API_URL + "/newsletters/image/" + image_path;
    //},
    GetChats: async function (model, limit) {
        return await api.get("/" + model + "/chats?limit=" + limit);
    },
    GetChat: async function (model, chat_id) {
        return await api.get("/" + model + "/chats/" + chat_id);
    },
    StartChatWithLLM: async function (model, message) {
    // Wrap the message in an object if it's a string
    const payload = typeof message === 'string' ? { message: message } : message;
    return await api.post("/" + model + "/chats", payload);
    },
    ContinueChatWithLLM: async function (model, chat_id, message) {
    // Wrap the message in an object if it's a string
    const payload = typeof message === 'string' ? { message: message } : message;
    return await api.post("/" + model + "/chats/" + chat_id, payload);
    },
    GenerateReport: async function (model, chat_id, user_pref) {
    return await api.post("/" + model + "/chats/" + chat_id + "/report", {
        user_pref: user_pref
    });
},
}

export default DataService;