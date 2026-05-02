import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/hooks/use-cart";
import React, { useState } from "react";
import { Check, ArrowRight, CreditCard, ShieldCheck, Truck, Lock } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

type Step = "information" | "shipping" | "payment" | "success";

function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<Step>("information");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    country: "",
    zipCode: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "information") setStep("shipping");
    else if (step === "shipping") setStep("payment");
    else if (step === "payment") {
      setStep("success");
      clearCart();
      window.scrollTo(0, 0);
    }
  };

  if (!mounted) return null;

  if (items.length === 0 && step !== "success") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <section className="pt-60 pb-40 text-center">
          <h1 className="font-display text-4xl mb-6">No items to checkout</h1>
          <Link to="/collections" className="text-gold hover:underline">
            Return to collections
          </Link>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-40 pb-32">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          {step !== "success" && (
            <div className="flex justify-between items-center mb-16 max-w-2xl mx-auto">
              <StepIndicator
                label="Info"
                active={step === "information"}
                completed={step !== "information"}
              />
              <div className="flex-1 h-px bg-border mx-4" />
              <StepIndicator
                label="Shipping"
                active={step === "shipping"}
                completed={step === "payment"}
              />
              <div className="flex-1 h-px bg-border mx-4" />
              <StepIndicator
                label="Payment"
                active={step === "payment"}
                completed={false}
              />
            </div>
          )}

          {step === "success" ? (
            <SuccessMessage />
          ) : (
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-7">
                <form onSubmit={nextStep} className="space-y-10">
                  {step === "information" && (
                    <div className="animate-fade-in">
                      <h2 className="font-display text-4xl mb-8">Contact Information</h2>
                      <div className="space-y-6">
                        <Field
                          label="Email Address"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          type="email"
                          required
                        />
                        <div className="grid sm:grid-cols-2 gap-6">
                          <Field
                            label="First Name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                          />
                          <Field
                            label="Last Name"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === "shipping" && (
                    <div className="animate-fade-in">
                      <h2 className="font-display text-4xl mb-8">Shipping Details</h2>
                      <div className="space-y-6">
                        <Field
                          label="Street Address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                        />
                        <div className="grid sm:grid-cols-2 gap-6">
                          <Field
                            label="City"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                          />
                          <Field
                            label="Zip Code"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <Field
                          label="Country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {step === "payment" && (
                    <div className="animate-fade-in">
                      <h2 className="font-display text-4xl mb-8">Payment Secure</h2>
                      <div className="bg-cream/30 p-8 border border-border rounded-lg space-y-8">
                        <div className="flex items-center gap-4 text-gold">
                          <Lock size={20} />
                          <span className="font-serif italic">
                            Your transaction is encrypted and secure.
                          </span>
                        </div>
                        <div className="space-y-6">
                          <Field
                            label="Card Number"
                            name="card"
                            placeholder="0000 0000 0000 0000"
                            required
                          />
                          <div className="grid grid-cols-2 gap-6">
                            <Field label="Expiry" name="expiry" placeholder="MM/YY" required />
                            <Field label="CVC" name="cvc" placeholder="000" required />
                          </div>
                        </div>
                        <div className="flex gap-4 pt-4">
                          <ShieldCheck size={24} className="text-muted-foreground" />
                          <p className="text-xs text-muted-foreground font-serif">
                            By confirming, you agree to our terms of service. Original works are
                            shipped with white-glove service and full insurance coverage.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="group w-full bg-foreground text-background px-8 py-5 text-sm tracking-widest hover:bg-ink transition flex items-center justify-center gap-3"
                  >
                    {step === "payment" ? "CONFIRM ACQUISITION" : "CONTINUE"}
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </form>
              </div>

              <div className="lg:col-span-5 bg-cream/20 p-8 border border-border">
                <h3 className="font-display text-2xl mb-8">Your Acquisition</h3>
                <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-cream overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-display text-lg">{item.title}</h4>
                        <p className="text-xs text-muted-foreground font-serif italic">
                          {item.quantity} × € {item.price.toLocaleString()}
                        </p>
                      </div>
                      <span className="font-display">
                        € {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-6 border-t border-border font-serif">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>€ {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>White-glove Shipping</span>
                    <span>{step === "information" ? "Calculated next" : "€ 250"}</span>
                  </div>
                  <div className="flex justify-between pt-4 font-display text-2xl border-t border-border mt-4">
                    <span>Total</span>
                    <span>
                      € {(totalPrice + (step === "information" ? 0 : 250)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StepIndicator({
  label,
  active,
  completed,
}: {
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${
          completed
            ? "bg-gold border-gold text-background"
            : active
              ? "border-foreground text-foreground"
              : "border-border text-muted-foreground"
        }`}
      >
        {completed ? <Check size={18} /> : <span className="text-sm">{active ? "•" : ""}</span>}
      </div>
      <span
        className={`eyebrow text-[10px] ${active ? "text-foreground" : "text-muted-foreground"}`}
      >
        {label}
      </span>
    </div>
  );
}

function Field({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="eyebrow block text-[11px] mb-2">{label}</label>
      <input
        className="w-full bg-transparent border-b border-border py-3 font-serif text-lg focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground/30"
        {...props}
      />
    </div>
  );
}

function SuccessMessage() {
  return (
    <div className="text-center py-20 animate-fade-up">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gold/10 text-gold mb-10">
        <Check size={48} strokeWidth={1} />
      </div>
      <h1 className="font-display text-6xl mb-6">
        Acquisition <em className="italic">Initiated</em>
      </h1>
      <p className="font-serif text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
        Your request has been received by the studio. A personal confirmation email with your
        certificate of authenticity and shipping timeline has been sent.
      </p>
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Truck size={18} />
            <span className="eyebrow text-[10px]">Secure Logistics</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} />
            <span className="eyebrow text-[10px]">Fully Insured</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard size={18} />
            <span className="eyebrow text-[10px]">Invoice Sent</span>
          </div>
        </div>
        <Link
          to="/"
          className="mt-12 inline-flex items-center gap-3 border border-foreground px-10 py-5 text-sm tracking-widest hover:bg-foreground hover:text-background transition"
        >
          RETURN TO ATELIER
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
