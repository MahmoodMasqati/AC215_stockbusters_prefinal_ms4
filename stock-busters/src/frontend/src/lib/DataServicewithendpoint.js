// DataService.js - Frontend service to connect to your chat agent container

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class DataService {
    /**
     * Get list of chats
     * @param {string} model - Model type (e.g., 'llm')
     * @param {number} limit - Number of chats to retrieve
     */
    static async GetChats(model, limit = 20) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/chats?model=${model}&limit=${limit}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching chats:', error);
            throw error;
        }
    }

    /**
     * Get a specific chat by ID
     * @param {string} model - Model type
     * @param {string} chatId - Chat ID
     */
    static async GetChat(model, chatId) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/chat/${chatId}?model=${model}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching chat:', error);
            throw error;
        }
    }

    /**
     * Start a new chat with LLM
     * @param {string} model - Model type
     * @param {object} message - Message object with content
     */
    static async StartChatWithLLM(model, message) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/chat/start?model=${model}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        content: message.content
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error starting chat:', error);
            throw error;
        }
    }

    /**
     * Continue an existing chat
     * @param {string} model - Model type
     * @param {string} chatId - Chat ID
     * @param {object} message - Message object with content
     */
    static async ContinueChatWithLLM(model, chatId, message) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/chat/${chatId}/continue?model=${model}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        content: message.content
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error continuing chat:', error);
            throw error;
        }
    }

    /**
     * Get list of reports
     * @param {string} model - Model type
     * @param {number} limit - Number of reports to retrieve
     */
    static async GetReports(model, limit = 20) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/reports?model=${model}&limit=${limit}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching reports:', error);
            throw error;
        }
    }

    /**
     * Get a specific report by ID
     * @param {string} model - Model type
     * @param {string} reportId - Report ID
     */
    static async GetReport(model, reportId) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/report/${reportId}?model=${model}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching report:', error);
            throw error;
        }
    }

    /**
     * Generate a report from a chat
     * @param {string} model - Model type
     * @param {string} chatId - Chat ID
     */
    static async GenerateReport(model, chatId) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/report/generate?model=${model}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        chat_id: chatId
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error generating report:', error);
            throw error;
        }
    }

    /**
     * Get stock detail
     * @param {string} model - Model type
     * @param {string} symbol - Stock symbol
     * @param {string} reportId - Report ID
     */
    static async GetStockDetail(model, symbol, reportId) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/stock/${symbol}?model=${model}&report_id=${reportId}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching stock detail:', error);
            throw error;
        }
    }
}

export default DataService;