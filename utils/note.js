import { promises as fs } from 'fs'

const pathNotes = "data/notes.json"

async function getNotes() {
    const data = await fs.readFile(pathNotes, "utf8")
    const notes = await JSON.parse(data)
    return notes
}

async function isNote(note) {
    if (typeof note != 'object') {
        return false
    }
    const keys = ["id", "owner", "content"]
    let count = 0
    for (let k1 in note) {
        for (let k2 of keys) {
            if (String(k1).toLowerCase() === String(k2).toLowerCase()) {
                count += 1
            }
        }
    }
    if (count === 3) {
        return true
    }
    return false
}

async function isUniq(note) {
    const notes = await getNotes()
    for (let u of notes) {
        if (String(u.id) === String(note.id)) {
            return false
        }
    }
    return true
}

export async function writeNote(note) {
    const ifnote = await isNote(note)
    if (ifnote === false) {
        return { "false": "data missing" }
    }
    const ifUniq = await isUniq(note)
    if (ifUniq === false) {
        return { "false": "id exist" }
    }
    const notes = await getNotes()
    notes.push(note)
    await fs.writeFile(pathNotes, JSON.stringify(notes))
    return { "true": note }
}

export async function getNotesByNmae(name) {
    const notes = await getNotes()
    const arr = notes.filter((u) => {
        if (String(u.owner) === String(name)) {
            return u
        }
    })
    if (arr) {
        return { "true": arr }
    }
    return { "false": "not fond" }
}

export async function update(id, user) {
    const notes = await getNotes()
    for (let n of notes) {
        if (String(n.id) === String(id)) {
            for (let k in user) {
                n[k] = user[k]
            }
            await fs.writeFile(pathNotes, JSON.stringify(notes))
            return { "true":n}
        }
    }
    return {"false":"id not exist"}
}

export async function deleteNote(id){
    const notes = await getNotes()
    for(let n of notes){
        if(String(n.id) === String(id)){
            notes.splice(notes.indexOf(n),1)
            await fs.writeFile(pathNotes,JSON.stringify(notes))
            return {"true":"remove"}
        }
    }
    return {"false":"id not exist"}
}