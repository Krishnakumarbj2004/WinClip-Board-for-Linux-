export const LIMIT = 25;
export const MAX_BYTES = 4 * 1024 * 1024;
export const TYPES = ['text/plain;charset=utf-8','text/plain','UTF8_STRING','text/html','image/png','image/jpeg','image/bmp','image/x-bmp'];
export function isText(mime) { return mime === 'UTF8_STRING' || mime.startsWith('text/plain'); }
export function sensitive(mimes) { return mimes.some(m => /passwordmanagerhint|concealedtype|x-kde-secret|x-keepass|x-sensitive/i.test(m)); }
export function choose(mimes) {
    if (sensitive(mimes) || mimes.some(m => /^(text\/uri-list|x-special\/gnome-copied-files)$/i.test(m))) return [];
    const text = TYPES.slice(0,3).find(m => mimes.includes(m));
    const html = mimes.includes('text/html') ? 'text/html' : null;
    const image = TYPES.slice(4).find(m => mimes.includes(m));
    return text ? [text, ...(html ? [html] : [])] : html ? [html] : image ? [image] : [];
}
export class History {
    constructor(entries = []) { this.items = []; for (const e of entries.slice(0,LIMIT).reverse()) { if (e?.pinned === true) this.add(e); } }
    add(entry) {
        if (!entry || typeof entry.id !== 'string' || typeof entry.preview !== 'string' || !Array.isArray(entry.parts) || !entry.parts.length || entry.parts.some(p => !TYPES.includes(p.mime) || !Number.isInteger(p.size) || p.size < 1 || p.size > MAX_BYTES || typeof p.data !== 'string' || p.data.length !== 4 * Math.ceil(p.size / 3) || !/^[A-Za-z0-9+/]*={0,2}$/.test(p.data)) || entry.parts.reduce((n,p)=>n+p.size,0)>MAX_BYTES) return false;
        const old = this.items.find(e => e.id === entry.id);
        if (!old && this.items.length >= LIMIT && this.items.every(e => e.pinned)) return false;
        this.items = this.items.filter(e => e.id !== entry.id);
        this.items.unshift({...entry, pinned: Boolean(old?.pinned || entry.pinned)});
        while (this.items.length > LIMIT) { let i = this.items.length-1; while (i>=0 && this.items[i].pinned) i--; if(i<0) break; this.items.splice(i,1); }
        return true;
    }
    pin(id) { const e=this.items.find(e=>e.id===id); if(!e)return false; e.pinned=!e.pinned; return true; }
    remove(id) { this.items=this.items.filter(e=>e.id!==id); }
    clear() { this.items=this.items.filter(e=>e.pinned); }
    pinned() { return this.items.filter(e=>e.pinned); }
}
