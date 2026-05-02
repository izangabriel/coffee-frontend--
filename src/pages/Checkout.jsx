import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { createPaymentIntent, confirmOrder } from "../services/orderService.js";
import { useNavigate } from "react-router-dom";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ clientSecret, total, shippingAddress, onPaid }) => {
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useAuth();
    const { clearCart } = useCart();
    const navigate = useNavigate();

    const [paying, setPaying] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setPaying(true);
        setErrorMsg(null);

        try {
            const { error, paymentIntent } = await stripe.confirmPayment({
                elements,
                redirect: "if_required"
            });

            if (error) {
                setErrorMsg(error.message);
                setPaying(false);
                return;
            }

            if (paymentIntent.status === "succeeded") {
                const order = await confirmOrder(
                    user._id,
                    paymentIntent.id,
                    shippingAddress
                );

                onPaid();
                await clearCart();
                navigate(`/orders/${order._id}`);
            }

        } catch (err) {
            setErrorMsg(err.message);
            setPaying(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <PaymentElement />

            {errorMsg && (
                <p className="text-red-500 text-sm">{errorMsg}</p>
            )}

            <button
                type="submit"
                disabled={!stripe || paying}
                className="bg-stone-900 text-white py-3 rounded-xl hover:bg-black transition font-medium disabled:opacity-50"
            >
                {paying ? "Procesando pago..." : `Pagar $${total.toFixed(2)}`}
            </button>
        </form>
    );
};

const CartSummary = ({ cart, total }) => (
    <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-stone-800">Resumen del pedido</h2>

        {cart.items.filter(i => i.product).map(item => (
            <div key={item.product._id} className="flex justify-between items-center text-stone-700">
                <div className="flex items-center gap-3">
                    <img
                        src={item.product.images?.[0]?.url || "/placeholder.png"}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div>
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-sm text-stone-500">x{item.quantity}</p>
                    </div>
                </div>
                <p>${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
        ))}

        <hr />

        <div className="flex justify-between font-bold text-stone-900 text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
        </div>
    </div>
);

const AddressForm = ({ shippingAddress, setShippingAddress, onNext, user }) => {
    useEffect(() => {
        const defaultAddress = user?.address?.find(a => a.isDefault);
        if (defaultAddress) {
            setShippingAddress({
                street: defaultAddress.street || "",
                city: defaultAddress.city || "",
                state: defaultAddress.state || "",
                zipCode: defaultAddress.zipCode || "",
                country: defaultAddress.country || ""
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setShippingAddress(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const isComplete = Object.values(shippingAddress).every(v => v.trim() !== "");

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-stone-800">Dirección de envío</h2>

            {["street", "city", "state", "zipCode", "country"].map(field => (
                <input
                    key={field}
                    name={field}
                    value={shippingAddress[field]}
                    onChange={handleChange}
                    placeholder={{
                        street: "Calle y número",
                        city: "Ciudad",
                        state: "Estado",
                        zipCode: "Código postal",
                        country: "País"
                    }[field]}
                    className="border border-stone-300 rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
            ))}

            <button
                onClick={onNext}
                disabled={!isComplete}
                className="bg-stone-900 text-white py-3 rounded-xl hover:bg-black transition font-medium disabled:opacity-50"
            >
                Continuar al pago
            </button>
        </div>
    );
};

const Checkout = () => {
    const { user } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const [clientSecret, setClientSecret] = useState(null);
    const [total, setTotal] = useState(0);
    const [step, setStep] = useState("address");
    const [loadingIntent, setLoadingIntent] = useState(false);
    const [paid, setPaid] = useState(false);
    const [shippingAddress, setShippingAddress] = useState({
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: ""
    });

    useEffect(() => {
        if (!user) navigate("/auth");
        if (!paid && cart && cart.items.length === 0) navigate("/products");
    }, [user, cart, paid]);

    const handleNextStep = async () => {
        setLoadingIntent(true);
        try {
            const { clientSecret, total } = await createPaymentIntent(user._id);
            setClientSecret(clientSecret);
            setTotal(total);
            setStep("payment");
        } catch (err) {
            console.error("Error al crear payment intent:", err.message);
        } finally {
            setLoadingIntent(false);
        }
    };

    if (!cart) return <p className="p-6 text-stone-500">Cargando...</p>;

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-semibold text-stone-800 mb-10">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    {step === "address" && (
                        <AddressForm
                            shippingAddress={shippingAddress}
                            setShippingAddress={setShippingAddress}
                            onNext={handleNextStep}
                            user={user}
                        />
                    )}

                    {step === "payment" && clientSecret && (
                        <div className="flex flex-col gap-5">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setStep("address")}
                                    className="text-stone-500 hover:text-stone-800 text-sm underline"
                                >
                                    ← Cambiar dirección
                                </button>
                                <h2 className="text-xl font-semibold text-stone-800">Datos de pago</h2>
                            </div>

                            <p className="text-xs text-stone-400">
                                Tarjeta de prueba: <span className="font-mono">4242 4242 4242 4242</span> · cualquier fecha futura · cualquier CVC
                            </p>

                            <Elements stripe={stripePromise} options={{ clientSecret }}>
                                <CheckoutForm
                                    clientSecret={clientSecret}
                                    total={total}
                                    shippingAddress={shippingAddress}
                                    onPaid={() => setPaid(true)}
                                />
                            </Elements>
                        </div>
                    )}

                    {loadingIntent && (
                        <p className="text-stone-500">Preparando pago...</p>
                    )}
                </div>

                <CartSummary cart={cart} total={
                    cart.items.reduce((acc, item) => {
                        if (!item.product) return acc;
                        return acc + item.product.price * item.quantity;
                    }, 0)
                } />
            </div>
        </div>
    );
};

export default Checkout;