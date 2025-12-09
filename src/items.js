import React from 'react';
export default function Items({ items }) {
    return(
        <div>
            <h2>Reported Items</h2>
            {items.length ===0? (
                <p>No items reported yet.</p>
            ) : (
                <ul className="items-list">
                    {items.map(item => (
                        <li key={item.id} className="card">
                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                <strong>{item.name}</strong>
                                <span className="small">{item.type}</span>
                            </div>
                            {item.description && <p style={{marginTop:8}}>{item.description}</p>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}