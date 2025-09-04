import React,{ useState } from 'react'
import myImage from '../images/shopping cart.png'
function Counter() {
    //syntax for state
    const[count,setCount]=useState(0);

    //increment Function
    // const increment =()=>{
    //     //setCount(count+1);
    // }

    //     const decrement=()=>{
    //     if(count>0)
    //     {
    //         setCount(count-1);
    //     }
    // }

    return (
        <>

        <div className="card mb-3" style={{ maxWidth: '640px',maxHeight:'600px' }}>
            <div className="row g-0">
                <div className="col-md-4">
                    <img src={myImage} className="img-fluid rounded-start" alt="cart" />
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <h5 className="card-title">saree Set</h5>
                        <p className="card-text">Size: XL</p>
                        <p className="card-text">Seller:CHOICE</p>
                        <div style={{display:'flex',gap:'20px'}}>
                            <h4 className="card-text">
                            <small className="text-muted"><del>₹2,599</del></small></h4>
                        <h4 className='card-text'>₹479</h4>
                        <h5 className='card-text' style={{color:'green',padding:'3px'}}>81% off</h5>
                        </div>
                        <div style={{display:'flex',gap:'5px',textAlign:'center',padding:'10px'}}>
                        <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{padding:'5px',borderRadius:'50%',height:'25px',width:'25px'}}>-</button>
                        <form >
                            <input type='number' value={count} style={{width:'40px'}}/>
                        </form>
                        <button onClick={()=>{setCount(count+1)}}  style={{padding:'5px',borderRadius:'50%',height:'25px',width:'25px'}}>+</button>
                        </div>
                        <div>
                            <button type='button'>Add to cart</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </>
)
}

export default Counter
