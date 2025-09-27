import './Header.css'
import { useNavigate, useParams } from 'react-router-dom';

const Load = () => {
    const navigate = useNavigate();
    const userId = useParams();

    return (
        <div>
            <>
                {userId && (
                    <div className="App">
                        
                    </div>
                )}
                <button onClick={() => navigate('/')}>Navigation</button>
                <button onClick={() => navigate('/buyNow')}>Buy Now</button>
            </>
            <routes>
                <route path></route>
            </routes>
        </div>
    );
}

export default Load;