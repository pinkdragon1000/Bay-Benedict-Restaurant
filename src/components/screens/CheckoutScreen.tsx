'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PhoneInput, { isPossiblePhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { useApp } from '@/context/AppContext';
import type { Order } from '@/lib/types';

const TAX_RATE = 0.06;
const RESTAURANT_ADDRESS = '14 Harbor Way, Annapolis, MD 21401';

export function CheckoutScreen() {
  const { cart, cartSubtotal, navigate, setOrder, clearCart } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [method, setMethod] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const tax = cartSubtotal * TAX_RATE;
  const total = cartSubtotal + tax;

  const formatCard = (val: string) => val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  const formatExpiry = (val: string) => val.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').slice(0, 5);
  const cardDigits = cardNumber.replace(/\D/g, '');
  const cvvDigits = cvv.replace(/\D/g, '');

  const isExpiryValid = (value: string) => {
    const match = /^(\d{2})\/(\d{2})$/.exec(value);
    if (!match) return false;

    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return false;

    const expiresAt = new Date(year, month, 0, 23, 59, 59, 999);
    return expiresAt > new Date();
  };

  const getValidationErrors = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Enter your name.';
    if (!phone || !isPossiblePhoneNumber(phone)) nextErrors.phone = 'Enter a valid phone number.';
    if (method === 'Delivery' && address.trim().length < 8) nextErrors.address = 'Enter a complete delivery address.';
    if (cardDigits.length < 16) nextErrors.cardNumber = 'Enter a 16-digit card number.';
    if (!isExpiryValid(expiry)) nextErrors.expiry = 'Enter a valid future expiration date.';
    if (cvvDigits.length < 3) nextErrors.cvv = 'Enter a 3- or 4-digit CVV.';
    return nextErrors;
  };

  const clearError = (field: string) => {
    setErrors(prev => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handlePlaceOrder = () => {
    const nextErrors = getValidationErrors();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      const order: Order = {
        id: `BB-${Math.floor(10000 + Math.random() * 90000)}`,
        items: cart,
        name, phone, method,
        address: method === 'Delivery' ? address : undefined,
        subtotal: cartSubtotal,
        tax,
        total,
        estimatedTime: method === 'Pickup' ? '15–20 minutes' : '30–40 minutes',
      };
      setOrder(order);
      clearCart();
      navigate('confirmation');
    }, 1800);
  };

  const isFormStarted = Boolean(name || phone || address || cardNumber || expiry || cvv);

  if (isProcessing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-12 h-12 border-4 border-gray-200 border-t-burnt rounded-full mb-4"
        />
        <p className="text-navy font-bold text-[1.1rem]">Processing your order…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-12">
      <div className="max-w-[560px] mx-auto p-6">
        <h2 className="text-2xl font-extrabold text-navy mb-6">Checkout</h2>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">

          {/* Contact */}
          <Section title="Contact">
            <Input label="Name" value={name} onChange={v => { setName(v); clearError('name'); }} placeholder="Your name" error={errors.name} />
            <div>
              <label className="block text-[0.8rem] font-semibold text-gray-700 mb-[0.35rem]">Phone</label>
              <PhoneInput
                defaultCountry="US"
                value={phone}
                onChange={v => { setPhone(v ?? ''); clearError('phone'); }}
                placeholder="(410) 555-0000"
                style={{
                  display: 'flex', alignItems: 'center',
                  border: `1.5px solid ${errors.phone ? '#dc2626' : '#e5e7eb'}`,
                  borderRadius: '0.625rem', background: '#fff',
                  padding: '0 0.75rem',
                  transition: 'border-color 0.15s',
                } as React.CSSProperties}
                onFocus={() => {
                  const el = document.querySelector('.PhoneInput') as HTMLElement | null;
                  if (el) el.style.borderColor = errors.phone ? '#dc2626' : '#c44d29';
                }}
                onBlur={() => {
                  const el = document.querySelector('.PhoneInput') as HTMLElement | null;
                  if (el) el.style.borderColor = errors.phone ? '#dc2626' : '#e5e7eb';
                }}
                numberInputProps={{
                  style: {
                    flex: 1, padding: '0.75rem 0',
                    border: 'none', fontSize: '0.95rem', color: '#1d3461',
                    outline: 'none', background: 'transparent',
                    minWidth: 0,
                  },
                }}
                countrySelectProps={{
                  style: {
                    border: 'none', background: 'transparent',
                    cursor: 'pointer', fontSize: '0.9rem',
                    marginRight: '0.4rem',
                  },
                }}
              />
              {errors.phone && (
                <div className="text-red-600 text-[0.75rem] font-bold mt-[0.35rem]">{errors.phone}</div>
              )}
            </div>
          </Section>

          {/* Pickup / Delivery */}
          <Section title="Order Method">
            <div className="flex gap-3">
              {(['Pickup', 'Delivery'] as const).map(opt => (
                <button
                  key={opt}
                  onClick={() => setMethod(opt)}
                  className={`flex-1 py-3.5 rounded-xl border-2 font-bold cursor-pointer text-navy transition-all duration-150 ${method === opt ? 'border-burnt bg-[#fff5f2]' : 'border-gray-200 bg-white'}`}
                >
                  <span className="flex items-center justify-center gap-[0.45rem]">
                    {opt === 'Pickup' ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="3" width="15" height="13" rx="1"/>
                        <path d="M16 8h4l3 5v3h-7V8z"/>
                        <circle cx="5.5" cy="18.5" r="2.5"/>
                        <circle cx="18.5" cy="18.5" r="2.5"/>
                      </svg>
                    )}
                    {opt}
                  </span>
                </button>
              ))}
            </div>
            {method === 'Pickup' && (
              <div className="bg-[#e8f4fd] rounded-xl py-3 px-4 text-[0.85rem] text-navy">
                <div className="font-bold mb-[0.2rem]">Pickup Location</div>
                <div>{RESTAURANT_ADDRESS}</div>
              </div>
            )}
            {method === 'Delivery' && (
              <Input label="Delivery Address" value={address} onChange={v => { setAddress(v); clearError('address'); }} placeholder="Street, City, State, ZIP" error={errors.address} />
            )}
          </Section>

          {/* Payment */}
          <Section title="Payment">
            <div className="text-[0.75rem] text-gray-400 mb-2">Demo only — no real processing</div>
            <Input label="Card Number" value={cardNumber} onChange={v => { setCardNumber(formatCard(v)); clearError('cardNumber'); }} placeholder="1234 5678 9012 3456" error={errors.cardNumber} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Expiry" value={expiry} onChange={v => { setExpiry(formatExpiry(v)); clearError('expiry'); }} placeholder="MM/YY" error={errors.expiry} />
              <Input label="CVV" value={cvv} onChange={v => { setCvv(v.replace(/\D/g, '').slice(0, 4)); clearError('cvv'); }} placeholder="123" type="password" error={errors.cvv} />
            </div>
          </Section>

          {/* Order summary */}
          <Section title="Order Summary">
            {cart.map(ci => (
              <div key={ci.item.name} className="flex justify-between text-sm text-gray-700 mb-[0.4rem]">
                <span>{ci.item.name} × {ci.quantity}</span>
                <span>${(ci.item.price * ci.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="h-px bg-gray-200 my-3" />
            <div className="flex justify-between text-[0.85rem] text-slate-500 mb-1">
              <span>Tax</span><span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-[1.1rem] text-navy">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </Section>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className={`w-full py-[1.1rem] border-none rounded-2xl font-extrabold text-[1.05rem] transition-all duration-200 ${isFormStarted ? 'bg-burnt text-white' : 'bg-gray-200 text-gray-400'} ${isProcessing ? 'cursor-wait' : 'cursor-pointer'}`}
          >
            Place Order
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-3">
      <div className="font-bold text-[0.85rem] text-slate-500 uppercase tracking-[0.05em]">{title}</div>
      {children}
    </div>
  );
}

function Input({ label, value, onChange, placeholder, type = 'text', error }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; error?: string;
}) {
  return (
    <div>
      <label className="block text-[0.8rem] font-semibold text-gray-700 mb-[0.35rem]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full p-3 rounded-[0.625rem] border-[1.5px] text-[0.95rem] text-navy outline-none box-border transition-[border-color] duration-150 ${error ? 'border-red-600 focus:border-red-600' : 'border-gray-200 focus:border-burnt'}`}
      />
      {error && (
        <div className="text-red-600 text-[0.75rem] font-bold mt-[0.35rem]">{error}</div>
      )}
    </div>
  );
}
