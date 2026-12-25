import { openDB } from 'idb';

const dbPromise = await openDB ('keyval-store', 1, {
    upgrade(db) {
        db.createObjectStore('keyval');
    },
});
export async function get(key) {
    return dbPromise.get('keyval',key);
}
export async function set(key,val) {
    return dbPromise.put('keyval', val, key);
}
export async function del(key) {
    return dbPromise.delete('keyval',key);
}
export async function clear(){
    return dbPromise.clear('keyval');
}
export async function keys(){
    return dbPromise.getAllKeys('keyval');
}