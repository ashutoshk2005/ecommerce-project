import React from 'react'

export default function FormValidator(e) {

    let { name, value } = e.target
    switch (name) {
        case "name":
            {
                if (!value || value == 0) {
                    name += "Fill The Name"
                }
                else if (value.value < 3 || value.value > 50) {
                    name += "Enter atlast must be 3-50 character"
                }
                else {
                    return ""
                }

            }
        default: return ""
    }




}
