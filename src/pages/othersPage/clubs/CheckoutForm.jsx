import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const CheckoutForm = ({ club }) => {
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useAuth();
    const navigate = useNavigate();
    const axios = useAxiosSecure();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        try {
            const { data } = await axios.post(
                "/create-payment-intent",
                { amount: club.membershipFee }
            );

            const card = elements.getElement(CardElement);

            const { paymentIntent, error } =
                await stripe.confirmCardPayment(data.clientSecret, {
                    payment_method: {
                        card,
                        billing_details: {
                            email: user.email,
                            name: user.displayName,
                        },
                    },
                });

            if (error) {
                toast.error(error.message);
                return;
            }

            if (paymentIntent.status === "succeeded") {
                await axios.post("/payments", {
                    clubId: club._id,
                    clubName: club.clubName,
                    memberEmail: user.email,
                    amount: club.membershipFee,
                    transactionId: paymentIntent.id,
                });

                toast.success("Payment successful! Joined the club.");
                navigate(`/dashboard/${user.role === "admin" ? "admin" : user.role === "clubManager" ? "manager" : "member"}`);
            }
        } catch (error) {
            toast.error("Payment failed");
            console.log(error);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md space-y-4"
        >
            <CardElement className="p-3 border rounded bg-white" />

            <button
                className="btn btn-primary w-full"
                type="submit"
                disabled={!stripe}
            >
                Pay ৳ {club.membershipFee} & Join
            </button>
        </form>
    );
};

export default CheckoutForm;
