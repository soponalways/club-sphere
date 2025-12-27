import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import useAxios from '../../hooks/useAxios';
import useAuth from '../../hooks/useAuth';

const Login = ()=>  {
    const axios = useAxios(); 
    const { signInWithGoogle, signIn } = useAuth(); 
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

    const friendlyFirebaseError = (code) => {
        switch (code) {
            case 'auth/user-not-found':
                return 'No account found with this email.';
            case 'auth/wrong-password':
                return 'Incorrect password. Please try again.';
            case 'auth/invalid-email':
                return 'Please provide a valid email address.';
            case 'auth/too-many-requests':
                return 'Too many attempts. Please try again later.';
            default:
                return 'Login failed. Please try again.';
        }
    };

    const saveUserToDB = async (user) => {
        try {
            const result =  await axios.put('/register', {
                uid: user.uid,
                displayName: user.displayName || 'No name',
                email: user.email,
                photoURL: user.photoURL || null,
                role: 'member',
            });
            const jwtReuslt =  await axios.post('/jwt', {email: user.email})
            console.log(jwtReuslt);
            const token = jwtReuslt?.data?.token; 
            localStorage.setItem("authToken", token)
            return result; 
        } catch (e) {
            console.warn('User save API failed. Not critical for login.', e);
        }
    };

    const onSubmit = async (data) => {
        const { email, password } = data;
        try {
            const userCredentials = await signIn(email, password);
            const user = userCredentials.user;
            const result = await saveUserToDB(user);

            if(result?.status === 200) {
                toast.success('Login successful!');
                await Swal.fire({
                    icon: 'success',
                    title: 'Welcome Back!',
                    text: 'You have logged in successfully',
                    confirmButtonText: 'Continue',
                });

                reset();
                navigate(from, { replace: true });
            }
        } catch (err) {
            console.error(err);
            toast.error(friendlyFirebaseError(err.code));
        }
    };

    const handleGoogleLogin = async () => {
        setLoadingGoogle(true);
        try {
            const userCredentials = await signInWithGoogle();
            const { user } = userCredentials;

            const result =  await saveUserToDB(user);

            if(result?.status === 200) {
                toast.success('Google sign-in successful!');
                navigate(from, { replace: true });
            }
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
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Login</h1>
                    <p className="text-sm md:textarea-md lg:text-lg opacity-70">Access your ClubSphere account</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left: Login Form */}
                    <div className="card bg-base-100 shadow-md p-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: 'Invalid email format',
                                        },
                                    })}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`}
                                    {...register('password', {
                                        required: 'Password is required',
                                        minLength: {
                                            value: 6,
                                            message: 'Minimum 6 characters required',
                                        },
                                    })}
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                                )}
                            </div>

                            <div className="mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Logging in...' : 'Login'}
                                </button>
                            </div>

                            <div className="text-sm text-center mt-2">
                                New to ClubSphere?{' '}
                                <Link to="/register" className="text-primary font-medium">
                                    Create an account
                                </Link>
                            </div>
                        </form>
                    </div>

                    {/* Right: Social Login */}
                    <div className="card bg-base-100 shadow-md p-6 flex flex-col justify-center gap-4">
                        <div className="text-center">
                            <h2 className="text-xl font-semibold">Quick Sign In</h2>
                            <p className="text-sm opacity-70">Continue with Google</p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleGoogleLogin}
                                className={`btn btn-outline btn-secondary w-full ${loadingGoogle ? 'loading' : ''}`}
                                disabled={loadingGoogle}
                            >
                                Continue with Google
                            </button>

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
export default Login;