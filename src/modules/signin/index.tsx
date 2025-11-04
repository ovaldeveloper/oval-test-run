import React from 'react';
import Input from '../../common/components/elements/input';
import Link from 'next/link';
import AuthLayout from '../../layouts/authLayout';
import { Formik, FormikErrors } from 'formik';
import { useDispatch } from "react-redux";
import { loginApi } from '../../redux/actions';
import { useRouter } from 'next/router';
import Spinner from '../../common/components/elements/spinner';

type InitialProps = {
    email: string;
    password: string;
};

const Signin = (props: any) => {
    const history = useRouter();
    const dispatch = useDispatch();

    const initialState: InitialProps = {
        email: "",
        password: "",
    };

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.email ||
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email) ||
            !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(values.email)) {
            errors.email = "Please enter a valid email address";
        }

        if (!values.password || values.password.length < 6) {
            errors.password = "Password not valid";
        }

        return errors;
    };

    return <AuthLayout
        title='Welcome Back'
        subtitle='Sign in to continue using CS Launchpad'
    >
        <Formik
            initialValues={initialState}
            validate={validate}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
                setSubmitting(true);

                const payload = {
                    ...values
                };

                // Signin APi call
                await dispatch<any>(loginApi(payload, history));

                setSubmitting(false);
            }}
        >
            {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                handleBlur,
                isSubmitting,
            }) => (
                <form onSubmit={handleSubmit} className='mt-8 lg:mt-12'>
                    <Input
                        label="Email Address"
                        placeholder="Email Address"
                        name="email"
                        type='email'
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.email && touched.email ? errors.email : ""}

                    />
                    <Input
                        isPassword
                        label="Password"
                        placeholder="Password"
                        name="password"
                        type='password'
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.password && touched.password ? errors.password : ""}

                    />

                    <div className=''>
                        <Link href='forgot-password'>
                            <a className='font-semibold text-white text-sm-15 lg:text-base'>
                            Forgot Password
                            </a>
                        </Link>
                    </div>

                    <div className='relative mt-8 lg:mt-12'>
                        <button
                            disabled={isSubmitting}
                            className='w-full block text-center text-sm-15 lg:text-base font-semibold py-4 px-6 bg-secondary ring-0 focus:ring-0 focus:outline-none rounded-lg'>
                            {isSubmitting ? <Spinner /> : "SIGN IN"}
                        </button>

                        <p className='text-center mt-6 lg:mt-8 text-xs lg:text-sm'>
                            New User? <Link href={"/signup"}>
                                <a className='text-secondary font-bold'>Sign up</a></Link>
                        </p>
                    </div>
                </form>
            )}
        </Formik>
    </AuthLayout>
};

export default Signin;
