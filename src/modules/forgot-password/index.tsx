import React from 'react';
import Input from '../../common/components/elements/input';
import Link from 'next/link';
import AuthLayout from '../../layouts/authLayout';
import { Formik, FormikErrors } from 'formik';
import { useDispatch } from "react-redux";
import { forgotPasswordApi } from '../../redux/actions';
import { useRouter } from 'next/router';
import Spinner from '../../common/components/elements/spinner';

type InitialProps = {
    email: string;
};

const ForgotPassword = (props: any) => {
    const history = useRouter();
    const dispatch = useDispatch();

    const initialState: InitialProps = {
        email: "",
    };

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.email || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
            errors.email = "Please enter a valid email address";
        }

        return errors;
    };

    return <AuthLayout
        title='Forgot Password'
        subtitle='Kindly fill in the details below to reset password'
    >
        <Formik
            initialValues={initialState}
            validate={validate}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
                setSubmitting(true);

                const payload = {
                    ...values
                };
                
                // ForgotPassword APi call
                await dispatch<any>(forgotPasswordApi(payload, history));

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

                    <div className='relative mt-8 lg:mt-12'>
                        <button
                            disabled={isSubmitting}
                            className='w-full block text-center text-sm-15 lg:text-base font-semibold py-4 px-6 bg-secondary ring-0 focus:ring-0 focus:outline-none rounded-lg'>
                            {isSubmitting ? <Spinner /> : "SIGN IN"}
                        </button>

                        <p className='text-center mt-6 lg:mt-8 text-xs lg:text-sm'>
                           <Link href={"/signin"}>
                                <a className='text-secondary font-bold'>Go Back</a></Link>
                        </p>
                    </div>
                </form>
            )}
        </Formik>
    </AuthLayout>
};

export default ForgotPassword;
