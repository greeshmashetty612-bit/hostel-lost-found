import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';

export default function
Report({addItem}){
    const [name, setName]=useState('');
    const [type, setType]=useState('Lost');
    const [description, setDescription]=useState('');
    const navigate= useNavigate();
    const handleSubmit=(e) => {
        e.preventDefault();
        if(!name.trim()){
            alert('Please enter an item name');
            return;
        }
        const newItem = { id: Date.now(), name: name.trim(), type, description: description.trim()};
        addItem(newItem);
        navigate('/items');
    };
    return(
        <div>
            <h2>Report a lost or found item</h2>
            <form onSubmit={handleSubmit}>
                <label>Item name</label>
                <input value={name} onChange={e => setName(e.target.value)}
                placeholder="e.g., Black wallet"/>
                <label>Type</label>
                <select value={type} onChange={e => setType(e.target.value)}>
                    <option>Lost</option>
                    <option>Found</option>
                </select>
                <label>Description</label>
                <textarea value={description} onChange={e=> setDescription(e.target.value)} rows="4" placeholder="Add more details (optional)"></textarea>
                <button type="submit" className="btn">Submit</button>
            </form>
        </div>
    );
    
}