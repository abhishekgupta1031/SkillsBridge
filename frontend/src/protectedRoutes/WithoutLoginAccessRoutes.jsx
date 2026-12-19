import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

function WithoutLoginAccessRoutes({children}) {
    const {user} = useUser();
    if (!user){
        return children;
    }
    return < Navigate to ="/"/>;
}

export default WithoutLoginAccessRoutes;