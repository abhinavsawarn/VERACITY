// History storage utilities using localStorage

export interface HistoryItem {
    id: string;
    timestamp: string;
    fileName: string;
    mediaType: 'image' | 'video' | 'audio';
    verdict: string;
    confidence: number;
    mediaPreview?: string; // base64 or URL
}

const HISTORY_KEY = 'veracity_history';
const MAX_HISTORY_ITEMS = 50;

export const saveToHistory = (item: HistoryItem): void => {
    try {
        const existing = getHistory();
        const updated = [item, ...existing].slice(0, MAX_HISTORY_ITEMS);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
        console.error('Failed to save to history:', error);
    }
};

export const getHistory = (): HistoryItem[] => {
    try {
        const stored = localStorage.getItem(HISTORY_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Failed to load history:', error);
        return [];
    }
};

export const clearHistory = (): void => {
    try {
        localStorage.removeItem(HISTORY_KEY);
    } catch (error) {
        console.error('Failed to clear history:', error);
    }
};

export const deleteHistoryItem = (id: string): void => {
    try {
        const existing = getHistory();
        const updated = existing.filter(item => item.id !== id);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
        console.error('Failed to delete history item:', error);
    }
};
