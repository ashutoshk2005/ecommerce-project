import React from 'react'

export default function ImageValidator(e) {

    if (e.target.files && e.target.files.length === 1) {
        let pic = e.target.files[0]
        if (!(["image/jpg", "image/jpeg", "image/png", "image/gif"].includes(pic.type))) {
            return "Invalid format pls upload png.jpg ,jpeg , gif format only"
        }
        else if (pic.size > 1048576) {
            return "Pic Size upload under 1 mb "
        }
        else
            return ""

    }


}
