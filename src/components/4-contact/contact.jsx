import React, { useMemo } from 'react'
import "./contact.css";
import { useForm, ValidationError } from '@formspree/react';
import Lottie from "lottie-react";
import CheckedAnimation from '../../animation/Checked.json'
import ContactUsAnimation from '../../animation/ContactUs.json'

function Contact() {
    const [state, handleSubmit] = useForm("xaqrbnez");
    // نسخ منفصلة لكل تركيب لمنع lottie-web من تعديل كائن الـ JSON المستورد
    // بشكل تراكمي عبر التنقلات المتكررة بين الصفحات
    const checkedAnimationData = useMemo(() => structuredClone(CheckedAnimation), []);
    const contactUsAnimationData = useMemo(() => structuredClone(ContactUsAnimation), []);
    return (
        <section id="contact" className='contact-us'>
            <h1 className='title'>
                <span className='icon-envelope'></span>
                Contact us
            </h1>
            <p className='sub-title'>Contact us for more information and get notified when I publish something new.</p>
            {state.succeeded && (
                <p className='flex' style={{ fontSize: "18px", marginBottom: "1.7rem", color: 'rgba(19, 165, 104, 1)' }}>
                    <Lottie loop={false} style={{ height: 55 }} animationData={checkedAnimationData} />
                    Your message has been sent successfully...
                </p>
            )}
            <div style={{ justifyContent: "space-between" }} className="flex">
                <form className='' onSubmit={handleSubmit}>
                    <div className='flex'>
                        <label htmlFor="email">Email Address: </label>
                        <input autoComplete='off' required type="email" name="email" id="email" />
                        <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                        />
                    </div>
                    <div className='flex' style={{ marginTop: "24px" }}>
                        <label htmlFor="message">Your Message: </label>
                        <textarea required name="message" id="message"></textarea>
                        <ValidationError
                            prefix="Message"
                            field="message"
                            errors={state.errors}
                        />
                    </div>
                    <button type="submit" disabled={state.submitting} className='submit'>
                        {state.submitting ? "Submitting..." : 'Submit'}
                    </button>
                </form>
                <div className='animation'>
                    <Lottie className='contact-animation' style={{ height: 500 }} animationData={contactUsAnimationData} />
                </div>
            </div>
        </section>
    )
}

export default Contact
