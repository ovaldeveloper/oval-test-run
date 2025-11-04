import React from 'react';
import Input from '../../common/components/elements/input';
import AuthLayout from '../../layouts/authLayout';
import { Formik, FormikErrors } from 'formik';
import { useDispatch } from "react-redux";
import { resetPasswordApi } from '../../redux/actions';
import { useRouter } from 'next/router';
import Spinner from '../../common/components/elements/spinner';

type InitialProps = {
    code: string;
    password: string;
};

const ResetPassword = (props: any) => {
    const history = useRouter();
    const dispatch = useDispatch();

    const initialState: InitialProps = {
        code: "",
        password: "",
    };

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.code || values.code.length < 6) {
            errors.code = "Code not valid";
        }

        if (!values.password || values.password.length < 6) {
            errors.password = "Password not valid";
        }

        return errors;
    };

    return <AuthLayout
        title='Reset Password'
        subtitle='Enter a new password & code sent in the form below'
    >
        <Formik
            initialValues={initialState}
            validate={validate}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
                setSubmitting(true);

                const payload = {
                    ...values
                };

                // ResetPassword APi call
                await dispatch<any>(resetPasswordApi(payload, history));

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
                        isPassword
                        label="Code"
                        placeholder="Code"
                        name="code"
                        type='text'
                        value={values.code}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.code && touched.code ? errors.code : ""}
                    />

                    <Input
                        isPassword
                        label="New Password"
                        placeholder="New Password"
                        name="password"
                        type='password'
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.password && touched.password ? errors.password : ""}

                    />

                    <div className='relative mt-8 lg:mt-12'>
                        <button
                            disabled={isSubmitting}
                            className='w-full block text-center text-sm-15 lg:text-base font-semibold py-4 px-6 bg-secondary ring-0 focus:ring-0 focus:outline-none rounded-lg'>
                            {isSubmitting ? <Spinner /> : "Reset Password"}
                        </button>
                    </div>
                </form>
            )}
        </Formik>
    </AuthLayout>
};

export default ResetPassword;
