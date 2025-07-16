import React, { useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../../../contexts/AuthContext/AuthContext';
import { useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import axios from 'axios';

const SignInWithGoogle = () => {

    const {googleSignIn} = useContext(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();

    const handleGoogleSignIn = () => {
        googleSignIn()
        .then( async(result) => {
            const user = result.user;
            const userInfo = {
                name: user.displayName,
                email: user.email,
                image: user.photoURL,
                termsAccepted: true,
                role: 'user',
                created_at: new Date().toISOString(),
                last_log_in: new Date().toISOString()
            }
            await axios.post(`${import.meta.env.VITE_API_BASE_URL}/users`, userInfo);

            const tokenRes = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/jwt`, {
                email: user.email
            });
            localStorage.setItem("scholar-nest-x-token", tokenRes.data.token);

            Swal.fire({
                icon: "success",
                title: "You have signed in with Google successfully!",
                showConfirmButton: false,
                timer: 1500
            });

            navigate(`${location.state ? location.state : "/"}`)
        })
        .catch(() => {
            Swal.fire({
                title: "Google sign-in failed. Please try again or use another account!",
                icon: "error",
                draggable: true
            });
        })
    }

    return (
        <button onClick={handleGoogleSignIn} className="btn btn-outline hover-accent mt-1"><FcGoogle className="text-xl" />Continue with Google</button>
    );
};

export default SignInWithGoogle;