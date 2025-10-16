import React, { useState, useEffect, useRef } from 'react';
import MultiSelect from '../components/MultiSelect';
import StarRating from '../components/StarRating';
import SignatureCanvas from '../components/SignatureCanvas';
import useFeedbackStore from '../store/feedbackStore';
import axios from 'axios';

const stepTitles = [
  "Customer Details",
  "Purchase & Feedback",
  "Rating & Signature"
];

const FeedbackForm = () => {
  const { step, setStep, formData, setFormData, resetForm } = useFeedbackStore();
  const [errors, setErrors] = useState({});
  const productOptions = ['Mens Wear', 'Womens Wear', 'Kids Wear', 'Footwear'];

  // Set purchase_date default to today
  useEffect(() => {
    if (!formData.purchase_date) {
      const today = new Date().toISOString().substr(0, 10);
      setFormData({ purchase_date: today });
    }
  }, [formData.purchase_date, setFormData]);

  const validateStep = () => {
    let newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required.";
      if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = "Valid email is required.";
      if (!formData.phone.trim() || formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) newErrors.phone = "Enter a valid 10-digit phone number.";
      if (!formData.purchase_date) newErrors.purchase_date = "Purchase date required.";
    }
    if (step === 2) {
      if (!formData.products || formData.products.length === 0) newErrors.products = "Select at least one product.";
      if (!formData.feedback.trim()) newErrors.feedback = "Feedback cannot be empty.";
    }
    if (step === 3) {
      if (!formData.rating_quality) newErrors.rating_quality = "Rate product quality.";
      if (!formData.rating_staff) newErrors.rating_staff = "Rate staff service.";
      if (!formData.rating_overall) newErrors.rating_overall = "Rate overall experience.";
      if (!formData.signature) newErrors.signature = "Signature is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep() && step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    try {
      await axios.post('http://localhost:5000/api/feedback', formData);
      alert('Feedback submitted successfully!');
      resetForm();
      setStep(1);
      setErrors({});
    } catch (error) {
      if (error.response && error.response.data && error.response.data.error) {
        alert('Error: ' + error.response.data.error);
      } else {
        alert('Submission failed. Try again.');
      }
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'url("/form.jpg") center center / cover no-repeat',
        paddingTop: '60px',
        color: '#fff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{
        background: 'rgba(58, 75, 102, 0.77)', 
        borderRadius: '13px',
        maxWidth: '400px',
        margin: 'auto',
        padding: '40px 32px 32px 32px',
        boxShadow: '0 6px 36px 0 rgba(32,36,49,0.19)',
        marginTop: '32px',
        backdropFilter: 'blur(12px)', 
        border: '1.5px solid rgba(255,255,255,0.18)', 
      }}>
        <div style={{ marginBottom: '22px' }}>
          <h2 style={{
            fontWeight: 600,
            fontSize: '2rem',
            marginBottom: '3px',
            textAlign: 'center'
          }}>
            {stepTitles[step - 1]}
          </h2>
          <ProgressBar step={step} />
        </div>

        {step === 1 && (
          <>
            <TextInput
              label="Name"
              value={formData.name}
              onChange={e => setFormData({ name: e.target.value })}
              placeholder="Your full name"
              error={errors.name}
            />
            <TextInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={e => setFormData({ email: e.target.value })}
              placeholder="your@email.com"
              error={errors.email}
            />
            <TextInput
              label="Phone"
              value={formData.phone}
              onChange={e => setFormData({ phone: e.target.value })}
              placeholder="10-digit number"
              maxLength={10}
              error={errors.phone}
            />
            <TextInput
              label="Purchase Date"
              type="date"
              value={formData.purchase_date}
              onChange={e => setFormData({ purchase_date: e.target.value })}
              error={errors.purchase_date}
            />
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>Products Purchased</label>
              <MultiSelect
                options={productOptions}
                selected={formData.products}
                onChange={products => setFormData({ products })}
              />
              {errors.products && <div style={errorStyle}>{errors.products}</div>}
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>Your Feedback</label>
              <textarea
                style={textareaStyle}
                value={formData.feedback}
                onChange={e => setFormData({ feedback: e.target.value })}
                placeholder="How was your shopping experience?"
              />
              {errors.feedback && <div style={errorStyle}>{errors.feedback}</div>}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div style={{ marginBottom: '22px' }}>
              <label style={labelStyle}>Rate Product Quality</label>
              <StarRating
                rating={formData.rating_quality}
                onChange={val => setFormData({ rating_quality: val })}
              />
              {errors.rating_quality && <div style={errorStyle}>{errors.rating_quality}</div>}
            </div>
            <div style={{ marginBottom: '22px' }}>
              <label style={labelStyle}>Rate Staff Service</label>
              <StarRating
                rating={formData.rating_staff}
                onChange={val => setFormData({ rating_staff: val })}
              />
              {errors.rating_staff && <div style={errorStyle}>{errors.rating_staff}</div>}
            </div>
            <div style={{ marginBottom: '22px' }}>
              <label style={labelStyle}>Rate Your Overall Experience</label>
              <StarRating
                rating={formData.rating_overall}
                onChange={val => setFormData({ rating_overall: val })}
              />
              {errors.rating_overall && <div style={errorStyle}>{errors.rating_overall}</div>}
            </div>
            <SignaturePad
              value={formData.signature}
              onChange={sig => setFormData({...formData, signature: sig})}
              error={errors.signature}
            />
          </>
        )}

        <div style={{
          marginTop: '16px',
          flexDirection: 'row',
          display: 'flex',
          justifyContent: 'space-between',  
        }}>
          {step > 1 && (
            <button onClick={prevStep} style={buttonStyleAlt}>Back</button>
          )}
          {step < 3 ? (
            <button onClick={nextStep} style={buttonStyle}>Next</button>
          ) : (
            <button onClick={handleSubmit} style={buttonStyle}>Submit Feedback</button>
          )}
        </div>
      </div>
    </div>
  );
};

const ProgressBar = ({ step }) => (
  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px', gap: '10px' }}>
    {[1, 2, 3].map(s => (
      <div
        key={s}
        style={{
          height: '7px',
          width: step === s ? '44px' : '25px',
          background: step >= s ? '#67cc5eff' : '#363946',
          borderRadius: '7px',
          transition: 'all 0.3s'
        }}
      />
    ))}
  </div>
);

const TextInput = ({ label, type = "text", error, ...props }) => (
  <div style={{ marginBottom: '16px' }}>
    <label style={labelStyle}>{label}</label>
    <input
      type={type}
      style={{
        ...inputStyle,
        ...(error ? { borderColor: '#dee6dbff' } : {}),
        ...(type === 'date' ? { colorScheme: 'dark' } : {})
      }}
      {...props}
    />
    {error && <div style={{ ...errorStyle, marginTop: '4px' }}>{error}</div>}
  </div>
);

const inputStyle = {
  width: '95%',
  padding: '12px 8px',
  background: '#23273598',
  border: '1.8px solid #373950',
  borderRadius: '6px',
  color: '#fff',
  fontSize: '1.05rem',
  outline: 'none',
  marginTop: '7px',
};

const textareaStyle = {
  width: '100%',
  padding: '10px 8px',
  background: '#232735',
  border: '1.8px solid #373950',
  borderRadius: '6px',
  color: '#fff',
  fontSize: '1.05rem',
  minHeight: '65px',
  outline: 'none',
  marginTop: '7px',
  resize: 'vertical'
};

const buttonStyle = {
  background: '#dfd3b0ff',
  color: '#222',
  fontWeight: 600,
  fontSize: '1rem',
  padding: '12px 28px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  marginLeft: 'auto'
};

const buttonStyleAlt = {
  ...buttonStyle,
  background: '#373950',
  color: '#fff',
  marginLeft: '0'
};

const labelStyle = {
  marginBottom: '5px',
  fontWeight: 500,
  display: 'block'
};

const errorStyle = {
  color: '#ff0707be',
  fontSize: '0.93rem'
};

const SignaturePad = ({ value, onChange, height = 160, error }) => {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  // size canvas for devicePixelRatio
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      const w = canvas.clientWidth;
      const h = height;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      canvas.style.height = `${h}px`;
      ctx.scale(ratio, ratio);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      // restore existing image if value present
      if (value) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, w, h);
        img.src = value;
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [height, value]);

  const getPos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawingRef.current = true;
    canvas.setPointerCapture(e.pointerId);
    lastRef.current = getPos(e);
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastRef.current = pos;
  };

  const onPointerUp = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    drawingRef.current = false;
    try { canvas.releasePointerCapture?.(e.pointerId); } catch {}
    onChange && onChange(canvas.toDataURL());
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onChange && onChange('');
  };

  return (
    <div style={{ marginBottom: '12px' }}>
      <label style={labelStyle}>Signature</label>
      <div
        style={{
          border: error ? '1.8px solid #ff0707be' : '1.8px solid #373950',
          borderRadius: 6,
          padding: 6,
          background: '#232735',
        }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            width: '100%',
            height,
            display: 'block',
            touchAction: 'none' /* required to allow drawing on mobile */,
            background: 'transparent',
            borderRadius: 4
          }}
        />
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button type="button" onClick={clear} style={buttonStyleAlt}>Clear</button>
        <button
          type="button"
          onClick={() => onChange && onChange(canvasRef.current?.toDataURL?.() || '')}
          style={buttonStyle}
        >
          Save
        </button>
      </div>
      {error && <div style={{ ...errorStyle, marginTop: 6 }}>{error}</div>}
    </div>
  );
};

export default FeedbackForm;
