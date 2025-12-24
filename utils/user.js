import { promises as fs } from 'fs'

const pathUsers = "data/users.json"

async function getUsers() {
    const data = await fs.readFile(pathUsers, "utf8")
    const users = await JSON.parse(data)
    return users
}

async function isUser(user) {
    if (typeof user != 'object') {
        return false
    }
    const keys = ["id", "username"]
    let count = 0
    for (let k1 in user) {
        for (let k2 of keys) {
            if (String(k1).toLowerCase() === String(k2).toLowerCase()) {
                count += 1
            }
        }
    }
    if (count === 2) {
        return true
    }
    return false
}

async function isUniq(user) {
    const users = await getUsers()
    for (let u of users) {
        if (String(u.id) === String(user.id)) {
            return false
        }
    }
    return true
}

export async function writeUser(user) {
    const ifuser = await isUser(user)
    if (ifuser === false) {
        return { "false": "data missing" }
    }
    const ifUniq = await isUniq(user)
    if (ifUniq === false) {
        return { "false": "id exist" }
    }
    const users = await getUsers()
    users.push(user)
    await fs.writeFile(pathUsers,JSON.stringify(users))
    return {"true":user}
}

export async function isNmae(name){
    const users = await getUsers()
    for(let u of users){
        if(String(u.username) === String(name)){
            return true
        }
    }
    return false
}


