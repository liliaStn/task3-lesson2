import { useState } from "react";
export function Form() {
    const [name, setName] = useState('');

    return (
        <div>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
            <p>{name}</p>
           
            
        </div>
    )
}