import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import useAuth from '../../hooks/useAuth';
import useAxios from '../../hooks/useAxios';

const Register= ()=>  {
    const { createUser, updateUserProfile, signInWithGoogle } = useAuth(); 
    const axios = useAxios(); 

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm();

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const [loadingGoogle, setLoadingGoogle] = useState(false);

    // Friendly firebase error map
    const friendlyFirebaseError = (code) => {
        switch (code) {
            case 'auth/email-already-in-use':
                return 'This email is already in use. Please use a different email.';
            case 'auth/invalid-email':
                return 'Please provide a valid email address.';
            case 'auth/weak-password':
                return 'The password is too weak — please use at least 6 characters.';
            case 'auth/popup-closed-by-user':
                return 'The process was cancelled midway. Please try again.';
            default:
                return 'There was a problem with registration. Please try again later.';
        }
    };

    // Password regex: at least one lowercase, one uppercase, min 6 chars
    const passwordPattern = /(?=.*[a-z])(?=.*[A-Z]).{6,}/;

    const onSubmit = async (data) => {
        const { name, email, password, photoURL } = data;
        try {
            const userCredential = await createUser(email, password);
            const user = userCredential.user;

            // update displayName and photoURL
            await updateUserProfile({
                displayName: name,
                photoURL: photoURL || "https://i.ibb.co.com/rRLp6QDq/1754969543978-1.png",
            });

           const dataToRegister = {
               uid: user.uid,
               displayName: name,
               email: email,
               photoURL: photoURL || null,
               role: 'member',
               createdAt: new Date().toISOString(),
               lastSignInTime: new Date().toISOString()
           }
            const result = await axios.post('/register', dataToRegister)
            // console.log({result});
            const jwtReuslt = await axios.post('/jwt', { email: email })
            console.log(jwtReuslt);
            const token = jwtReuslt?.data?.token;
            localStorage.setItem("authToken", token)

           if(result.data.success) {
               // success message
               toast.success('Registration successful!');
               await Swal.fire({
                   icon: 'success',
                   title: 'Welcome ' + name + '!',
                   text: 'You are registered successfully.',
                   confirmButtonText: 'Continue',
               });

               reset();
               navigate(from, { replace: true });
           } else {
               toast.error(result.data.message)
           }
        } catch (err) {
            console.error(err);
            const message = friendlyFirebaseError(err.code);
            toast.error(message);
        }
    };

    const handleGoogleLogin = async () => {
        setLoadingGoogle(true);
        try {
            const userCredentials = await signInWithGoogle();
            const { user } = userCredentials;

            const dataToRegister = {
                uid: user.uid,
                displayName: user.displayName || 'No name',
                email: user.email,
                photoURL: user.photoURL || "https://i.ibb.co.com/rRLp6QDq/1754969543978-1.png",
                role: 'member',
                createdAt: new Date().toISOString(), 
                lastSignInTime: new Date().toISOString()
            }

            const result = await axios.put('/register', dataToRegister); 
            console.log({result});
            const jwtReuslt = await axios.post('/jwt', { email: user.email })
            console.log(jwtReuslt);
            const token = jwtReuslt?.data?.token;
            localStorage.setItem("authToken", token)
            
            toast.success('Google sign-in successful!');
            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
            toast.error(friendlyFirebaseError(err.code));
        } finally {
            setLoadingGoogle(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 p-6">
            <div className="w-full max-w-5xl">
                {/* Title */}
                <div className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Register</h1>
                    <p className="text-sm md:textarea-md lg:text-lg opacity-70">Create an account to discover and join clubs on ClubSphere</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left: Form */}
                    <div className="card bg-base-100 shadow-md p-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label className="label">
                                    <span className="label-text">Full Name</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Your full name"
                                    className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                    {...register('name', { required: 'Please enter your name' })}
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                            </div>

                            <div>
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input
                                    type="email"
                                    placeholder="email@example.com"
                                    className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
                                    })}
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                            </div>

                            <div>
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Choose a password"
                                    className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`}
                                    {...register('password', {
                                        required: 'Password is required',
                                        minLength: { value: 6, message: 'Minimum 6 characters required' },
                                        pattern: {
                                            value: passwordPattern,
                                            message: 'Password must contain at least one uppercase and one lowercase letter',
                                        },
                                    })}
                                />
                                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                                <p className="text-xs opacity-70 mt-1">Password must have at least one uppercase, one lowercase letter, and a minimum of 6 characters.</p>
                            </div>

                            <div>
                                <label className="label">
                                    <span className="label-text">Photo URL</span>
                                </label>
                                <input
                                    type="url"
                                    placeholder="Enter you photo url"
                                    className="input input-bordered w-full"
                                    {...register('photoURL')}
                                />
                            </div>

                            <div className="mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Registering...' : 'Register'}
                                </button>
                            </div>

                            <div className="text-sm text-center mt-2">
                                Already have an account? <Link to="/login" className="text-primary font-medium">Login</Link>
                            </div>
                        </form>
                    </div>

                    {/* Right: Social login + info */}
                    <div className="card bg-base-100 shadow-md p-6 flex flex-col justify-center gap-4">
                        <div className="text-center">
                            <h2 className="text-xl font-semibold">Quick Sign in</h2>
                            <p className="text-sm opacity-70">Use Google to sign in quickly</p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleGoogleLogin}
                                className={`btn btn-outline btn-secondary w-full ${loadingGoogle ? 'loading' : ''}`}
                                disabled={loadingGoogle}
                            >
                                Continue with Google
                            </button>

                            {/* Placeholder for other social providers if needed later */}

                            <div className="divider">OR</div>

                            <div className="text-sm text-center opacity-70">
                                By continuing you agree to ClubSphere's Terms and Privacy.
                            </div>

                            <div className="mt-2 text-center">
                                <Link to="/" className="btn btn-ghost">Back to Home</Link>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register; 