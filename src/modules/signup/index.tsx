import React from 'react';
import Input from '../../common/components/elements/input';
import Link from 'next/link';
import AuthLayout from '../../layouts/authLayout';
import { Formik, FormikErrors } from 'formik';
import { signupApi } from '../../redux/actions';
import { useDispatch } from "react-redux";
import { useRouter } from 'next/router';
import Spinner from '../../common/components/elements/spinner';
import CONSTANTS from '../../common/utils/constants';

type InitialProps = {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    password: string;
    desiredCourse: string;
    cohortStartDate?: string;
};

const Signup = (props: any) => {
    const history = useRouter();
    const dispatch = useDispatch();

    const initialState: InitialProps = {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
        desiredCourse: "",
        cohortStartDate: CONSTANTS.COHORT_STARTING_DATE
    };

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.firstName || values.firstName.length < 1 || !/^([^0-9]*)$/.test(values.firstName)) {
            errors.firstName = "Must be a valid first name";
        }

        if (!values.lastName || values.lastName.length < 1 || !/^([^0-9]*)$/.test(values.lastName)) {
            errors.lastName = "Must be a valid last name";
        }

        if (!values.email ||
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email) ||
            !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(values.email)) {
            errors.email = "Please enter a valid email address";
        }

        if (!values.phone || !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(values.phone) || values.phone?.length < 8) {
            errors.phone = "Must be a valid phone number";
        }

        if (!values.desiredCourse || values.desiredCourse.length < 1) {
            errors.desiredCourse = "Kindly enter your desired course. e.g UI/UX, Design, Frontend";
        }

        if (!values.password || values.password.length < 6) {
            errors.password = "Password too short i.e minimum of 6";
        }

        return errors;
    };
    return <AuthLayout
        title='Get Started'
        subtitle='Create an account to start using CS Launchpad'
    >
        <Formik
            initialValues={initialState}
            validate={validate}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
                setSubmitting(true);

                const payload = {
                    ...values,
                    firstName: values.firstName.trim(),
                    lastName: values.lastName.trim(),
                    email: values.email.trim(),
                };

                // Signup APi call
                await dispatch<any>(signupApi(payload, history));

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
                    <div className='grid grid-cols-2 gap-x-2 lg:gap-x-4'>
                        <Input
                            label="First Name"
                            placeholder="First Name"
                            name="firstName"
                            value={values.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={errors.firstName && touched.firstName ? errors.firstName : ""}
                        />
                        <Input
                            label="Last Name"
                            placeholder="Last Name"
                            name="lastName"
                            value={values.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={errors.lastName && touched.lastName ? errors.lastName : ""}
                        />
                    </div>
                    <Input
                        label="Phone Number"
                        placeholder="Phone Number"
                        name="phone"
                        type='tel'
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.phone && touched.phone ? errors.phone : ""}
                    />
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
                        label="Desired Career Path"
                        placeholder="Desired Career Path"
                        name="desiredCourse"
                        type='text'
                        value={values.desiredCourse}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.desiredCourse && touched.desiredCourse ? errors.desiredCourse : ""}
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

                    <p className='text-white text-[11px] md:text-xs lg:text-sm'>By signing up, you agree to our {" "}
                    <Link href="/terms-and-conditions">
                        <a className='text-secondary'>
                            terms and conditions.
                        </a>
                    </Link></p>

                    <div className='relative mt-8 lg:mt-12'>
                        <button
                            type='submit'
                            disabled={isSubmitting}
                            className='w-full block text-center text-sm-15 lg:text-base font-semibold py-4 px-6 bg-secondary ring-0 focus:ring-0 focus:outline-none rounded-lg'>
                            {isSubmitting ? <Spinner /> : "CREATE NEW ACCOUNT"}
                        </button>

                        <p className='text-center mt-6 lg:mt-8 text-xs lg:text-sm'>
                            Already registered? <Link href={"/signin"}>
                                <a className='text-secondary font-bold'>Sign in</a></Link>
                        </p>
                    </div>
                </form>)}
        </Formik>
    </AuthLayout>
};

export default Signup;
