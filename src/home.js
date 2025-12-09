import React from 'react';
import {Link} from 'react-router-dom';
export default function Home(){
    return(
        <div style={{
            textAlign: 'center',
            marginTop: '80px',
            fontFamily:'Arial, sans-serif',
        }}>
            <h1 style={{fontSize: '2.5rem',color: '#0077cc', letterSpacing: '1px'}}>LOST AND FOUND</h1>
            <p style={{color: '#444',fontSize:'1.1rem', marginTop:'10px'}}>Welcome! This simple app helps hostel students report and view lost or found items.</p>
            <div style={{ marginTop:16}}>
                <Link to="/report"><button className="btn">Report an item</button></Link>{''}
                <Link to="/items"><button className="btn ghost">View items</button></Link>
            </div>
        </div>
    );
}