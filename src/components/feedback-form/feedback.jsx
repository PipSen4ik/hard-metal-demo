import React, { useRef } from 'react';
import {Field, Formik} from 'formik';
import emailjs from '@emailjs/browser';
import feedbackCss from "./feedbackCss.module.css";

const Feedback = () => {
    const form = useRef();

    const validatePhone = (phone) =>{

    }

    return <div>
        <Formik
            initialValues={{name: '', phone: '', policy: false}}
            validate={values => {
                const errors = {};
                if (!values.phone) {
                    errors.phone = 'Обязательное поле';
                } else if (
                    !/^\d{11}$/i.test(values.phone)
                ) {
                    errors.phone = 'Неверный формат телефона';
                }

                if (!values.name) {
                    errors.name = 'Обязательное поле';
                } else if (
                    !/^[A-Za-zА-Яа-я]+(?:[ '-][A-Za-zА-Яа-я]+)*$/i.test(values.name)
                ){
                    errors.name = 'Неверный формат имени';
                }

                if (!values.policy) {
                    errors.policy = 'Обязательное поле';
                }

                return errors;
            }}
            onSubmit={(values, {setSubmitting}) => {

                emailjs
                    .sendForm('', '', form.current, {
                        publicKey: ''
                    })
                    .then(
                        (error) => {
                            console.log(error.text);
                        }
                    );

                setTimeout(() => {
                    setSubmitting(false);
                }, 400);
            }}
        >
            {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  isSubmitting,
              }) => (
                <form ref={form} onSubmit={handleSubmit}>
                    <h2 className={feedbackCss.title}>Обратная связь</h2>
                    <div className={feedbackCss.grid}>
                        <input
                            className={feedbackCss.name}
                            type="text"
                            name="name"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.name}
                            placeholder={"Ваше имя"}
                            maxLength={30}
                        />
                        <div className={feedbackCss.errors}>{errors.name && touched.name && errors.name}</div>
                        <input
                            className={feedbackCss.phone}
                            type="tel"
                            name="phone"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.phone}
                            placeholder={"Ваш телефон"}
                            maxLength={12}
                        />
                        <div className={feedbackCss.errors}>{errors.phone && touched.phone && errors.phone}</div>
                            <label className={feedbackCss.markkomarWrap}><Field className={feedbackCss.markkomar} type={"checkbox"} name={"policy"}/><p>Я согласен с <u><a href={"https://test.ru/privacy/"}
                                                                               target={"_blank"} rel={"noreferrer"}>политикой обработки
                                персональных данных.</a></u></p></label>
                        <div className={feedbackCss.errors}>{errors.policy && touched.policy && errors.policy}</div>
                        <button className={feedbackCss.submit} type="submit" disabled={isSubmitting}>Оставить заявку
                        </button>
                    </div>
                </form>
            )}
        </Formik>
    </div>
}

export default Feedback;
