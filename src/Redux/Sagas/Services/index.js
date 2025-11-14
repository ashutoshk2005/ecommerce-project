// api calling services 
// collection is a table name

// d't call image  
export async function createRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}`, {
            method: "Post",
            headers: {
                "content-type": "application/Json"
            },
            body: JSON.stringify(payload)
        })
        return await response.json()

    }
    catch (error) {
        console.log(error)
    }
}

// inlcude image
export async function createMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}`, {
            method: "Post",
            headers: {
                "content-type": "application/Json"
            },
            body: payload
        })
        return await response.json()

    }
    catch (error) {
        console.log(error)
    }
}
export async function getRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}`, {
            method: "GET",
            headers: {
                "content-type": "application/Json"
            }
        })
        return await response.json()

    }
    catch (error) {
        console.log(error)
    }
}

// not include image
export async function updateRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/Json"
            },
            body: JSON.stringify(payload)
        })
        return await response.json()
    }
    catch (error) {
        console.log(error)
    }
}
// include image
export async function updateRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/Json"
            },
            body: payload
        })
        return await response.json()
    }
    catch (error) {
        console.log(error)
    }
}

//delete 
export async function deleteRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "DELETE",
            headers: {
                "content-type": "application/Json"
            }
        })
        return await response.json()
    }
    catch (error) {
        console.log(error)
    }
}