import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useContext, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Loading from '../../../components/Loading';
import Swal from 'sweetalert2';
import { AuthContext } from '../../../contexts/AuthContext/AuthContext';

const PaymentCheckoutForm = () => {

    const stripe = useStripe();
    const elements = useElements();
    const { applicationId } = useParams();
    const  axiosSecure = useAxiosSecure();
    const [error, setError] = useState('');
    const {user} = useContext(AuthContext);
    const navigate = useNavigate();

    const {isPending, data: applicationInfo = {}} = useQuery({
        queryKey: ['applications', applicationId],
        queryFn: async() => {
            const res = await axiosSecure.get(`/application/${applicationId}/own`);
            return res.data;
        }
    });

    if(isPending){
        return <Loading></Loading>;
    }

    const amount = applicationInfo.applicationFees + applicationInfo.serviceCharge;
    const amountInCents = amount * 100;

    const handleSubmit = async(e) => {
        e.preventDefault();

        if(!stripe || !elements){
            return;
        };

        const card = elements.getElement(CardElement);

        if(!card){
            return;
        };

        const {error, paymentMethod} = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if(error){
            setError(error.message);
        }
        else{
            setError('');
            console.log(paymentMethod);

            Swal.fire({
                title: 'Processing Your Payment',
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            const res = await axiosSecure.post('/create-payment-intent', {
                amountInCents,
                applicationId
            })

            const clientSecret = res.data.clientSecret;

            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                    billing_details: {
                        name: user.displayName,
                        email: user.email
                    },
                },
            });

            if (result.error) {
                setError(result.error.message);
            }
            else {
                setError('');
                if (result.paymentIntent.status === 'succeeded') {

                    const transactionId = result.paymentIntent.id;
                    const paymentData = {
                        applicationId,
                        email: user.email,
                        amount,
                        transactionId: transactionId,
                        paymentMethod: result.paymentIntent.payment_method_types
                    }

                    const paymentRes = await axiosSecure.post('/payments', paymentData);
                    if (paymentRes.data.insertedId) {
                        Swal.close();
                        await Swal.fire({
                            icon: 'success',
                            title: 'Payment Successful!',
                            html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
                            confirmButtonText: 'Go to My Applications',
                        });
                        navigate('/dashboard/my-applications');
                    }
                }
            }
        }

        
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto">
                <CardElement className='p-2 border rounded'>
                </CardElement>
                <button type='submit' className="btn btn-primary text-white w-full" disabled={!stripe}>Pay ৳ {amount}</button>
                {
                    error && <p className='text-red-500'>{error}</p>
                }
            </form>
        </div>
    );
};

export default PaymentCheckoutForm;